"""Bake anatomical hands into the original v170 rig without changing event clocks.

Run from project root with numpy/scipy. The body mesh, skin weights, hand joint
lengths, staff mesh and its world-space motion, and non-pose game data are never
rebuilt. No optimization or IK runs in a browser. Exact baseline avoids drift.
"""
from pathlib import Path
import json
import struct
import subprocess
import numpy as np
from scipy.spatial.transform import Rotation as R, Slerp

BASE = 'c525e6de9fd287f7bf9b207fbd180a944732a936'
# The previous neutral rig provides individual finger-extension directions.
NEUTRAL = '3aa8df766ccfba2ec46c22ece52b4204cb2e7219'

def glb(rev):
    raw = subprocess.check_output(['git', 'show', rev+':web/mosesCast143.glb'])
    n = struct.unpack_from('<I', raw, 12)[0]
    return json.loads(raw[20:20+n]), bytearray(raw[28+n:])

g, buf = glb(BASE)
neutral, _ = glb(NEUTRAL)
nodes = g['nodes']
parent = {c:i for i,n in enumerate(nodes) for c in n.get('children', [])}
pos = [np.array(n.get('translation', [0,0,0]), float) for n in nodes]
rot = [R.from_quat(n.get('rotation', [0,0,0,1])) for n in nodes]
straight = [R.from_quat(n.get('rotation', [0,0,0,1])) for n in neutral['nodes']]
source_rot = rot.copy()
palm_l = np.array([.002, 1., .04])
palm_r = np.array([.013, 1., .027])

def smooth(x):
    x = np.clip(x,0,1)
    return x*x*(3-2*x)

def unit(a):
    return a / max(1e-10, np.linalg.norm(a))

def aim(x,y):
    a,b = unit(x),unit(y)
    dot = np.clip(a@b,-1,1)
    if dot < -.99999:
        return R.from_rotvec(np.pi*unit(np.cross(a,[1,0,0] if abs(a[0])<.85 else [0,1,0])))
    return R.from_quat([*np.cross(a,b),1+dot])

def interp(a,b,f):
    return a * R.from_rotvec((a.inv()*b).as_rotvec()*f)

def values(acc):
    a = g['accessors'][acc]
    v = g['bufferViews'][a['bufferView']]
    z = {'SCALAR':1,'VEC3':3,'VEC4':4}[a['type']]
    return np.frombuffer(buf, '<f4', count=a['count']*z,
        offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,z).copy()

def append(data,kind):
    a=np.asarray(data,dtype='<f4')
    n=len(buf)
    buf.extend(a.tobytes())
    g['bufferViews'].append(dict(buffer=0,byteOffset=n,byteLength=a.nbytes))
    v=dict(bufferView=len(g['bufferViews'])-1,componentType=5126,count=len(a),type=kind)
    if kind == 'SCALAR':
        v.update(min=[float(a.min())],max=[float(a.max())])
    g['accessors'].append(v)
    return len(g['accessors'])-1

def read_tracks(clip):
    ro,mv = {},{}
    for ch in clip['channels']:
        sh = clip['samplers'][ch['sampler']]
        tt = values(sh['input']).ravel()
        a = values(sh['output'])
        t = ch['target']
        if t['path']=='rotation':
            ro[t['node']] = Slerp(tt, R.from_quat(a))
        else:
            mv[t['node']] = tt,a
    return ro,mv

class Pose:
    def __init__(self,tracks,t):
        self.q = source_rot.copy()
        self.p = pos.copy()
        for i,sp in tracks[0].items():
            self.q[i] = sp(np.clip(t,sp.times[0],sp.times[-1]))
        for i,(tt,v) in tracks[1].items():
            self.p[i]=np.array([np.interp(t,tt,v[:,j]) for j in range(3)])
        self.memo={}
    def get(self,i):
        if i in self.memo:
            return self.memo[i]
        if i in parent:
            a,b=self.get(parent[i])
            w=a*self.q[i], b+a.apply(self.p[i])
        else:
            w=self.q[i],self.p[i]
        self.memo[i]=w
        return w
    def orient(self,i,w):
        self.q[i]=self.get(parent[i])[0].inv()*w
        self.memo.clear()
    def place(self,i,w,p):
        a,b=self.get(parent[i])
        self.q[i]=a.inv()*w
        self.p[i]=a.inv().apply(p-b)
        self.memo.clear()
    def arm(self,A,B,C,e,w):
        ar,s=self.get(A)
        _,o=self.get(B); _,k=self.get(C)
        self.orient(A,aim(o-s,e-s)*ar)
        br,o=self.get(B);_,k=self.get(C)
        self.orient(B,aim(k-o,w-o)*br)

def elbow(shoulder,goal,pole,L1,L2):
    ray=unit(goal-shoulder)
    d=np.clip(np.linalg.norm(goal-shoulder),abs(L1-L2)+.002,L1+L2-.002)
    reach=shoulder+ray*d
    along=(L1*L1-L2*L2+d*d)/(2*d)
    center=shoulder+ray*along
    side=unit(pole-shoulder-ray*(ray@(pole-shoulder)))
    if np.linalg.norm(side)<.5:
        alt=np.array([0,-1.,.05]);side=unit(alt-ray*(ray@alt))
    return center+np.sqrt(max(0,L1*L1-along*along))*side,reach

# Grip: thumb pad crosses the near side of the shaft from the index side.
# Change only the three existing thumb joints, preserving palm and other digits.
def thumb_tip():
    q=R.identity()
    v=np.zeros(3)
    for idx in (7,6,5,4):
        v=v+q.apply(pos[idx]);q=q*rot[idx]
    return v
def thumb_chain(i):
    q=R.identity()
    v=np.zeros(3)
    for j in (7,6,5,4):
        o=v+q.apply(pos[j])
        if i==j:
            return q,o
        q=q*rot[j];v=o
# Tube ends flare; only the center grip band's small radius matters here.
thumb_goal=pos[68]+source_rot[68].apply([-.023,.044,-.006])
for _ in range(8):
    for i,weight in ((5,.72),(6,.53),(7,.22)):
        a,b=thumb_chain(i)
        new=aim(thumb_tip()-b,thumb_goal-b)
        turn=new.as_rotvec()
        turn=unit(turn)*min(.17,np.linalg.norm(turn))*weight
        rot[i]=a.inv()*R.from_rotvec(turn)*a*rot[i]
        nodes[i]['rotation']=rot[i].as_quat().tolist()

# The neutral off hand is a relaxed, asymmetric fan rather than five copies
# of the same bend. Pinky/ring stay curled when the index leads a gesture.
digits=((31,30,29),(43,42,41),(47,46,45),(39,38,37),(35,34,33))
relax=(.07,.17,.09,.01,-.06)
open_amount=(.40,.59,.51,.38,.28)
for ji,(chain,a) in enumerate(zip(digits,relax)):
    for j,i in enumerate(chain):
        rot[i]=interp(source_rot[i],straight[i],a*(.7 if j==0 else 1))
        nodes[i]['rotation']=rot[i].as_quat().tolist()

def grip(p,t,name,end):
    S,E,W=26,25,24
    _,s=p.get(S);_,e=p.get(E);wq,w=p.get(W)
    propq,tip=p.get(68)
    out=smooth(t/.27)*smooth((end-t)/.32)
    if name=='Moses_Staff':
        # The rod is off-hand from release until exactly the existing catch.
        out*=1-smooth((t-.29)/.128)*smooth((2.12-t)/.141)
        power=.36
    elif name=='Moses_Sea':
        out*=1-smooth((t-3.02)/.43)
        power=.98
    else:
        power=.60
    f=out*power
    if f<.001:
        return
    a,b=np.linalg.norm(s-e),np.linalg.norm(e-w)
    shaft=propq.apply([0,1,0])
    # Rotate the hand AROUND the shaft, solving the real upper/lower arm. The
    # original rigid prop transform is restored in the new wrist frame.
    best=(float('inf'),None)
    for deg in range(-145,146,5):
        q=R.from_rotvec(shaft*np.deg2rad(deg))*wq
        hand=unit(q.apply(palm_l))
        desired=tip-q.apply(pos[68])
        ideal=desired-b*hand
        pole=.73*ideal+.27*e
        El,reach=elbow(s,desired,pole,a,b)
        flex=1-unit(reach-El)@hand
        delta=np.linalg.norm(reach-desired)
        # Avoid elbow flare or cross-body motion even when a lower mathematical
        # bend is available; choose the nearby middle, not a locked elbow.
        cost=flex+9*delta+1.8*np.linalg.norm(El-e)+.000022*deg*deg+4*max(0,.176-El[0])
        if cost<best[0]:
            best=(cost,(deg,El))
    deg,El=best[1]
    q=R.from_rotvec(shaft*np.deg2rad(deg)*f)*wq
    desired=tip-q.apply(pos[68])
    El,reach=elbow(s,desired,e+(El-e)*f,a,b)
    p.arm(S,E,W,El,reach)
    p.orient(W,q)
    p.place(68,propq,tip)

def right_hand(p,t,name,end):
    u=smooth(t/.24)*smooth((end-t)/.35)
    if name=='Moses_Staff':
        catch=smooth((t-1.78)/.22)*smooth((2.24-t)/.19)
        cast=smooth((t-.13)/.24)*smooth((.99-t)/.46)
        offset=np.array([-.08*cast-.024*catch,-.083*cast-.021*catch,.055*cast])
        opened=max(.82*cast,.38*catch)
    elif name=='Moses_Sea':
        ease_out=smooth((t-.94)/.90)*smooth((end-t)/.35)
        tuck=smooth((t-.31)/.44)*smooth((1.55-t)/.43)
        offset=np.array([-.035*tuck,-.051*tuck+.021*ease_out,.015*ease_out])
        opened=ease_out
    else:
        offset=np.array([-.022,-.048,.008])*u
        opened=.29*smooth((t-1.46)/.65)*smooth((end-t)/.5)
    rw,w=p.get(48);_,e=p.get(49);_,s=p.get(50)
    a,b=np.linalg.norm(s-e),np.linalg.norm(e-w)
    if np.linalg.norm(offset)>.001:
        E,W=elbow(s,w+offset,e+[-.035*u,-.025*u,0],a,b)
        p.arm(50,49,48,E,W)
    _,w=p.get(48);_,el=p.get(49)
    fore=unit(w-el);pal=unit(rw.apply(palm_r))
    rw=interp(rw,aim(pal,fore)*rw,.60*u)
    # Modest anatomical pronation around the palm's long axis, not a broken
    # wrist flick; the thumb opens later and less than the first two fingers.
    rw=R.from_rotvec(unit(rw.apply(palm_r))*(.33*opened-.11*u))*rw
    p.orient(48,rw)
    return opened

for clip in g['animations']:
    name=clip['name']
    tr=read_tracks(clip)
    end=max(s.times[-1] for s in tr[0].values())
    # Keep all original keys and give the hand correction a smooth safe cadence.
    times=np.unique(np.r_[tr[0][24].times,np.linspace(0,end,round(end*60)+1)].astype(np.float32)).tolist()
    dense={i:[] for i in (24,25,26,48,49,50,68)}
    prop=[]
    for t in times:
        p=Pose(tr,t)
        grip(p,t,name,end)
        right_hand(p,t,name,end)
        for i,a in dense.items():
            v=p.q[i].as_quat()
            a.append(-v if a and a[-1]@v<0 else v)
        prop.append(p.p[68])
    clock=append(times,'SCALAR')
    def write(i,mode,tu,out):
        existed=next((c for c in clip['channels'] if c['target']=={'node':i,'path':mode}),None)
        v.append(dict(input=tu,output=append(out,'VEC4' if mode=='rotation' else 'VEC3'),interpolation='LINEAR'))
        if existed:
            existed['sampler']=len(v)-1
        else:
            clip['channels'].append(dict(sampler=len(v)-1,target=dict(node=i,path=mode)))
    v=clip['samplers']
    for i,a in dense.items():
        write(i,'rotation',clock,a)
    write(68,'translation',clock,prop)
    # One compact curve for free-hand gestures; full rig samples stay unchanged.
    ts=np.unique(np.r_[0,np.linspace(0,end,25),end].astype(np.float32)).tolist()
    thin=append(ts,'SCALAR')
    for k,group in enumerate(digits):
        for j,i in enumerate(group):
            qs=[]
            for t in ts:
                if name=='Moses_Staff':
                    o=max(smooth((t-.13)/.24)*smooth((.99-t)/.46)*.82,
                        smooth((t-1.78)/.22)*smooth((2.24-t)/.19)*.38)
                elif name=='Moses_Sea':
                    o=smooth((t-.94)/.90)*smooth((end-t)/.35)
                else:
                    o=.29*smooth((t-1.46)/.65)*smooth((end-t)/.5)
                q=interp(rot[i],straight[i],o*open_amount[k]*(.76 if j==0 else 1)).as_quat()
                qs.append(-q if qs and qs[-1]@q<0 else q)
            write(i,'rotation',thin,qs)
    if 'Moses_Staff'==name:
        th=append(ts,'SCALAR')
        for i in (5,6,7):
            qs=[]
            for t in ts:
                p=Pose(tr,t)
                closed=1-smooth((t-.37)/.15)*smooth((2.14-t)/.21)*.87
                q=(p.q[i]*R.from_rotvec((source_rot[i].inv()*rot[i]).as_rotvec()*closed)).as_quat()
                qs.append(-q if qs and qs[-1]@q<0 else q)
            write(i,'rotation',th,qs)
    # Drop dead samplers, leaving other channels, model and asset indices intact.
    active=sorted(set(ch['sampler'] for ch in clip['channels']))
    for ch in clip['channels']:
        ch['sampler']=active.index(ch['sampler'])
    clip['samplers']=[v[i] for i in active]

g['buffers'][0]['byteLength']=len(buf)
js=json.dumps(g,separators=(',',':')).encode()
js+=b' '*(-len(js)%4)
Path('web/mosesCast143.glb').write_bytes(struct.pack('<4sIII4s',b'glTF',2,len(js)+28+len(buf),len(js),b'JSON')
    +js+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
