"""Exact v157 source + authored staff toss, open hand, return, and staff plant."""
import copy, json, struct, subprocess
from pathlib import Path
import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.spatial.transform import Rotation as R, Slerp

rev='45b54fb28c1733d2b06527c2f8338c29b958cdd5'
def parse(commit):
    raw=subprocess.check_output(['git','show',f'{commit}:web/mosesCast143.glb'])
    n=struct.unpack_from('<I',raw,12)[0]
    return json.loads(raw[20:20+n]),bytearray(raw[28+n:])
g,buf=parse(rev)
old,_=parse('3aa8df766ccfba2ec46c22ece52b4204cb2e7219')
g.setdefault('extras',{})['assistStaff158']=copy.deepcopy(g['animations'][0])
ns=g['nodes'];parents={c:i for i,n in enumerate(ns) for c in n.get('children',[])}
local=[np.array(n.get('translation',[0,0,0]),float) for n in ns]
rest=[R.from_quat(n.get('rotation',[0,0,0,1])) for n in ns]
straight=[R.from_quat(n.get('rotation',[0,0,0,1])) for n in old['nodes']]
left=[i for i in range(4,24) if i%4!=0]
right=[i for i in range(28,48) if i%4!=0]
def nod(i):return rest[i]
def arr(i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
    return np.frombuffer(buf,'<f4',count=a['count']*{'SCALAR':1,'VEC3':3,'VEC4':4}[a['type']],
      offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(a['count'],-1).copy()
def add(v,k):
    a=np.asarray(v,dtype='<f4');n=len(buf);buf.extend(a.tobytes())
    g['bufferViews'].append(dict(buffer=0,byteOffset=n,byteLength=a.nbytes))
    entry=dict(bufferView=len(g['bufferViews'])-1,componentType=5126,count=len(a),type=k)
    if k=='SCALAR':entry.update(min=[float(a.min())],max=[float(a.max())])
    g['accessors'].append(entry);return len(g['accessors'])-1
def load_clip(c):
    rot={};mv={}
    for ch in c['channels']:
        t=ch['target'];v=c['samplers'][ch['sampler']]
        clock=arr(v['input']).ravel();values=arr(v['output'])
        if t['path']=='translation':mv[t['node']]=(clock,values)
        else:rot[t['node']]=Slerp(clock,R.from_quat(values))
    return rot,mv
def pose(tracks,t):
    qr=rest.copy();p=local.copy()
    for i,c in tracks[0].items():qr[i]=c(np.clip(t,c.times[0],c.times[-1]))
    for i,(ts,v) in tracks[1].items():p[i]=np.array([np.interp(t,ts,v[:,c]) for c in range(3)])
    return qr,p
def W(i):
    if i not in parents:return q[i],p[i]
    r,o=W(parents[i]);return r*q[i],o+r.apply(p[i])
def setW(i,r):q[i]=W(parents[i])[0].inv()*r
def place(i,r,x):
    a,b=W(parents[i])
    q[i]=a.inv()*r
    p[i]=a.inv().apply(x-b)
def unit(x):return np.asarray(x)/np.linalg.norm(x)
def aim(a,b):
    a,b=unit(a),unit(b);return R.from_quat([*np.cross(a,b),1+a@b])
def rot(x,y,z):return R.from_euler('xyz',[x,y,z],degrees=True)
def ease(t):
    v=np.clip(t,0,1);return v*v*(3-2*v)
def world_limb(i,j,k,point,pole):
    ar,h=W(i);fr,m=W(j);_,e=W(k);u=m-h;v=e-m
    axis=unit(point-h);d=np.clip(np.linalg.norm(point-h),abs(np.linalg.norm(u)-np.linalg.norm(v))+.001,np.linalg.norm(u)+np.linalg.norm(v)-.0005)
    per=unit(pole-h-axis*(axis@(pole-h)));a=(u@u-v@v+d*d)/(2*d)
    joint=h+a*axis+np.sqrt(max(0,u@u-a*a))*per
    setW(i,aim(u,joint-h)*ar)
    r,m=W(j);_,e=W(k)
    setW(j,aim(e-m,h+axis*d-m)*r)
def spline(ks,vs):return PchipInterpolator(ks,vs,axis=0)
def mixRotation(a,b,t):return a*R.from_rotvec((a.inv()*b).as_rotvec()*t)
def tracks(clip,keys,sample,nodes,moves):
    acc=add(keys,'SCALAR'); data={i:[] for i in nodes};pos={i:[] for i in moves}
    for t in keys:
        q,p=sample(t)
        for i,v in data.items():
            a=q[i].as_quat()
            if v and v[-1]@a<0:a=-a
            v.append(a)
        for i,v in pos.items():v.append(p[i])
    clip.update(channels=[],samplers=[])
    for kind,table,d in [('rotation',data,'VEC4'),('translation',pos,'VEC3')]:
        for i,v in table.items():
            clip['channels'].append(dict(sampler=len(clip['samplers']),target=dict(node=i,path=kind)))
            clip['samplers'].append(dict(input=acc,output=add(v,d),interpolation='LINEAR'))

# Physical loose prop uses the same original node 68 throughout. Its local
# rotation/translation are the sampled inverse of hand motion while released.
sn=g['animations'][0]; sea=g['animations'][1]
snake_base=load_clip(sn);sea_base=load_clip(sea)
q,p=pose(snake_base,0)
orig={i:W(i) for i in [2,24,48,57,62,65,68]}
sk=[0,.25,.43,.63,.84,1.09,1.58,1.85,2.00,2.12,2.24]
snakeLeft=spline(sk,[[.39,1.25,.29],[.41,1.30,.36],[.43,1.29,.46],[.40,1.25,.46],[.32,1.22,.40],[.30,1.24,.38],[.30,1.25,.39],[.32,1.31,.41],[.34,1.36,.39],[.36,1.29,.345],[.39,1.25,.29]])
snakeRight=spline(sk,[[ -.24,1.18,.23],[-.28,1.17,.21],[-.30,1.17,.16],[-.27,1.16,.17],[-.27,1.14,.19],[-.25,1.17,.20],[-.22,1.20,.23],[-.235,1.17,.22],[-.26,1.16,.20],[-.25,1.17,.21],[-.24,1.18,.23]])
def snake_actor(t):
    global q,p
    q,p=pose(snake_base,0);u=ease(t/.26)*ease((2.24-t)/.23)
    lean=spline(sk,[0,-.32,.54,.53,.30,.18,.14,.18,-.15,.08,0])(t)
    r,x=W(65);setW(65,rot(6*lean,10*lean,-1.2*lean)*r)
    p[65]+=np.array([-.014*lean,-.038*abs(lean),.031*lean])
    for i in [59,64]:
        f,o=orig[i-2];world_limb(i,i-1,i-2,o,o+[.05 if i==59 else -.06,.30,.44]);setW(i-2,f)
    for i in [54,53,52]:
        r,x=W(i);setW(i,rot(2.8*lean,3.5*lean,0)*r)
    head,x=W(2);setW(2,rot((5-4*ease((t-1.49)/.34))*u,-2*lean,0)*head)
    for ids,goal,pole in [((26,25,24),snakeLeft(t),np.array([.61,1.10,-.06])),((50,49,48),snakeRight(t),np.array([-.52,1.05,-.17]))]:
        r,x=W(ids[-1]);world_limb(*ids,x+(goal-x)*u,pole)
        f=W(ids[-1])[1]-W(ids[-2])[1]
        qnew=rot(1.4*lean,4.5*lean,0)*r
        setW(ids[-1],mixRotation(qnew,aim(qnew.apply([0,1,0]),f)*qnew,.43*u))
    openAmt=ease((t-.37)/.15)*ease((2.14-t)/.21)
    for i in left:q[i]=mixRotation(rest[i],straight[i],openAmt*.87)
    return q,p
release=.43;ground=.84;hide=.90;return_at=1.84;catch=2.12
snake_actor(release);rel=tuple(v for v in W(68));snake_actor(catch);grab=tuple(v for v in W(68))
forward=unit([.67,0,.745])
floorQ=R.from_matrix(np.column_stack([np.cross(forward,[0,1,0]),forward,[0,1,0]]))
floorP=np.array([.34,.038,.36])
def flight(a,b,u,lift,reverse=False):
    v=np.clip(u,0,1);rr=mixRotation(a[0],b[0],ease(v))
    pos=a[1]*(1-v)+b[1]*v+[0,4*lift*v*(1-v),0]
    return rr,pos
def snake(t):
    q,p=snake_actor(t)
    if release<=t<ground:
        place(68,*flight(rel,(floorQ,floorP),(t-release)/(ground-release),.192))
    elif ground<=t<return_at:
        place(68,floorQ,floorP)
    elif return_at<=t<catch:
        place(68,*flight((floorQ,floorP),grab,(t-return_at)/(catch-return_at),.153,True))
    return q,p
tracks(sn,sorted(set(np.linspace(0,2.24,136).tolist()+sk+[release,ground,hide,return_at,catch])),snake,sorted(set(snake_base[0])|set(left)|{68}),[65,68])

# Plant: grip height is derived from contact with the actual rigid staff's
# lower end (y=-1.19 in the prop model). This is a retained left-hand grip.
q,p=pose(sea_base,0);sea_orig={i:W(i) for i in [2,24,48,57,62,65,68]}
plant=1.08
rk=[0,.26,.53,.83,.96,plant,1.27,1.58,1.94,2.28,2.63,2.85,3.08,3.31,3.60]
bend=spline(rk,[0,0,0,.06,.31,1,.83,.42,.33,.28,.34,.37,.20,0,0])
open_right=spline(rk,[0,0,.02,.10,.16,.20,.50,.87,.99,1,1,1,.68,.31,0])
target_right=spline(rk,[[-.22,1.14,.17],[-.23,1.16,.20],[-.20,1.26,.26],[-.18,1.28,.32],[-.20,1.25,.36],[-.20,1.25,.39],[-.29,1.26,.40],[-.43,1.34,.24],[-.54,1.38,.12],[-.60,1.39,.02],[-.61,1.38,-.02],[-.60,1.36,-.02],[-.45,1.38,.28],[-.32,1.26,.28],[-.22,1.14,.17]])
hold=spline(rk,[[.36,1.32,.35],[.37,1.35,.37],[.43,1.49,.39],[.46,1.53,.52],[.43,1.37,.43],[.39,1.194,.36],[.39,1.194,.36],[.39,1.194,.36],[.39,1.194,.36],[.39,1.194,.36],[.39,1.194,.36],[.39,1.194,.36],[.46,1.247,.49],[.41,1.313,.36],[.36,1.32,.35]])
upright=R.from_matrix(np.column_stack([unit([.99,0,.141]),[0,1,0],unit([-.141,0,.99])]))
def seaPlant(t):
    global q,p
    q,p=pose(sea_base,0)
    d=bend(t);u=ease(t/.26)*ease((3.60-t)/.34)
    hip,x=W(65);setW(65,rot(5.2*d,8*d,-1.3*d)*hip)
    p[65]+=np.array([.009*d,-.063*d,.057*d])
    for i in [59,64]:
        f,o=sea_orig[i-2];world_limb(i,i-1,i-2,o,o+[.05 if i==59 else -.06,.31,.46]);setW(i-2,f)
    for i in [54,53,52]:
        r,x=W(i);setW(i,rot(2.9*d,-3.4*open_right(t),-.8*d)*r)
    r,x=W(2);setW(2,rot(4*d,3*open_right(t),0)*r)
    wash=ease((t-.48)/.5)*ease((3.51-t)/.37)
    baseQ,baseP=sea_orig[68]
    staffR=mixRotation(baseQ,upright,wash)
    # Given a desired prop transform, recover the wrist target. Rigid grip
    # stays attached throughout and the measured shaft butt reaches y≈0.
    gripR=staffR*rest[68].inv();staffP=baseP+(hold(t)-baseP)*u
    wrist=staffP-gripR.apply(local[68])
    world_limb(26,25,24,wrist,np.array([.67,1.10,-.15]));setW(24,gripR)
    rr,xx=W(48)
    off=xx+(target_right(t)-xx)*u
    world_limb(50,49,48,off,np.array([-.54,1.02,-.20]));
    aimRight=aim(rr.apply([0,1,0]),W(48)[1]-W(49)[1])*rr
    setW(48,mixRotation(rr,aimRight,.76*u))
    for i in right:q[i]=mixRotation(rest[i],straight[i],open_right(t)*.58)
    q[69]=q[69]*rot(2.5*d,0,0);q[70]=q[70]*rot(-6*d,1.8*d,0)
    return q,p
tracks(sea,sorted(set(np.linspace(0,3.60,199).tolist()+rk)),seaPlant,sorted(set(sea_base[0])|set(right)),[65])

g['buffers'][0]['byteLength']=len(buf)
js=json.dumps(g,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
Path('web/mosesCast143.glb').write_bytes(struct.pack('<4sIII4s',b'glTF',2,len(js)+28+len(buf),len(js),b'JSON')+js+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
