'''Reproduce the hand edit and the three anatomically continuous casting poses.

From the project root, run with Python, numpy and scipy. Source is the exact
v155 GLB, so rebaking does not compound a pose. The mesh, UVs, inverse bind
matrices, textures, glTF bones, staff model and event clocks are untouched.
'''
import json, struct, subprocess
from pathlib import Path
import numpy as np
from scipy.spatial.transform import Rotation as R, Slerp

b=subprocess.check_output(['git','show','3aa8df766ccfba2ec46c22ece52b4204cb2e7219:web/mosesCast143.glb'])
n=struct.unpack_from('<I',b,12)[0];g=json.loads(b[20:20+n]); buf=bytearray(b[28+n:])
ns=g['nodes'];par={ch:i for i,node in enumerate(ns) for ch in node.get('children',[])}
def arr(i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
    return np.frombuffer(buf,dtype='<f4',count=a['count']*{'SCALAR':1,'VEC3':3,'VEC4':4}[a['type']],
        offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(a['count'],-1).copy()
def unit(a):return a/np.linalg.norm(a)
def aim(a,b):
    a,b=unit(a),unit(b);return R.from_quat([*np.cross(a,b),1+a@b])
def smooth(a):
    a=np.clip(a,0,1);return a*a*(3-2*a)
def add(values,kind):
    a=np.asarray(values,dtype='<f4'); off=len(buf);buf.extend(a.tobytes())
    g['bufferViews'].append(dict(buffer=0,byteOffset=off,byteLength=a.nbytes))
    g['accessors'].append(dict(bufferView=len(g['bufferViews'])-1,componentType=5126,count=len(a),type=kind))
    return len(g['accessors'])-1
ROT=lambda i:R.from_quat(ns[i].get('rotation',[0,0,0,1]))
T=lambda i:np.array(ns[i].get('translation',[0,0,0]),float)
# Left thumb opposed to the four flexed weighted finger chains; right digits loosely flexed.
patch={"angles": {"7": [-0.24872284618392493, -0.28822445879128644, -0.3521153189920014, -0.8550312329218149], "6": [0.014258918451887866, 0.04196769979618272, -0.39843305638503035, 0.9161258074075214], "5": [-0.07297326390049164, 0.02891391141118218, -0.36375523661271314, 0.9281815643070297], "11": [-0.39430147306503077, -0.4141300628663157, 0.23697865712451932, -0.7854067452196651], "10": [0.31851219874527714, 0.023765149531246733, 0.04784002822277077, 0.9464124516392688], "9": [0.30684675531087213, 0.0826279915464355, 0.09986436503438097, 0.942891718260624], "15": [-0.3943014900934265, -0.4141300225599288, 0.2369787183482399, -0.7854067394507396], "14": [0.45819934575439714, 0.044880264521632754, 0.08780206477648335, 0.8833628466421356], "13": [0.18283421133865035, 0.07332587624124415, 0.07125260850621501, 0.9778128823137316], "23": [-0.39430144782516036, -0.41413002049119924, 0.23697871509908747, -0.7854067627420372], "22": [0.5191864200078652, 0.05901386972423578, 0.11397384209743963, 0.8449691046287642], "21": [0.1780764501500356, 0.1101371245671163, 0.08892838469848013, 0.9737814611548983], "19": [0.3943014799793888, 0.4141299809406266, -0.23697874846941483, 0.7854067573850189], "18": [-0.4067342320200751, -0.03574621787389683, -0.07067375397264006, -0.9101069678395868], "17": [0.27059063277692613, 0.10756596498774647, 0.10903539039053892, 0.9504322996784256], "31": [0.2547488052461313, -0.26741454907987877, -0.2639425222955223, 0.8910257291966105], "30": [-0.07656152997825046, -0.02089855204053165, 0.20050968652249793, 0.9764719393104179], "29": [-0.12133051007238534, -0.027276218178903036, 0.19905198669471205, 0.9720664698673235], "35": [-0.058673168955291226, -0.4398646980435735, 0.17660266448774767, 0.8785715711059674], "34": [0.10435534210075484, -0.004975193403364202, 0.22670404947383066, 0.9683441970589799], "33": [0.07552513360138076, -0.0061170834905263, 0.14615192586539447, 0.9863559955968736], "39": [-0.05867370279324364, -0.43986541352181724, 0.1766015634405088, 0.8785713985659782], "38": [0.10435652764665405, -0.0049748478115996045, 0.2267047379913156, 0.9683439098786513], "37": [-0.07552588613982353, 0.006114670427250963, -0.14615286693604923, -0.986355813494671], "47": [-0.05867368382519719, -0.4398653716369724, 0.17660155596607957, 0.8785714223052152], "46": [0.1043564822462002, -0.004974711839136718, 0.22670483973092714, 0.968343891651045], "45": [0.07552508561344463, -0.006117025450130238, 0.14615177172275104, 0.9863560224711082], "43": [-0.05867368597580247, -0.43986536331022486, 0.17660162375536395, 0.8785714127041385], "42": [0.10435714331024622, -0.004973329883111174, 0.22670565075161073, 0.9683436376345369], "41": [0.10330342376818662, -0.037352498174659715, 0.13015537229233703, 0.985389655203121]}, "staff": {"rotation": [0.2893817008341419, 0.3904443032911167, 0.5758841310561933, 0.6573955771432501], "translation": [0.029700590129424748, 0.12000771951983949, 0.01194404298723897]}}

base={i:ROT(i) for i in range(len(ns))}
for i,q in patch['angles'].items():ns[int(i)]['rotation']=q
ns[68].update(patch['staff'])
def world(i):
    if i not in par:return qr[i],tr[i]
    q,p=world(par[i]);return q*qr[i],p+q.apply(tr[i])
def setworld(i,r):qr[i]=world(par[i])[0].inv()*r
def left_elbow(wrist):
    # Move the hand slightly below a locked-out overhead pose. Keep arm length
    # and preserve the existing elbow bend plane.
    i,j,k=26,25,24
    hq,h=world(i); mq,m=world(j); _,end=world(k)
    u,v=m-h,end-m;d=unit(wrist-h);side=unit(u-d*(u@d))
    L=np.clip(np.linalg.norm(wrist-h),abs(np.linalg.norm(u)-np.linalg.norm(v))+.002,np.linalg.norm(u)+np.linalg.norm(v)-.001)
    span=(u@u-v@v+L*L)/(2*L)
    el=h+span*d+np.sqrt(max(0,u@u-span**2))*side
    setworld(i,aim(u,el-h)*hq);rq,p=world(j);_,at=world(k)
    setworld(j,aim(at-p,h+L*d-p)*rq)
def align_wrist(ret,fore,axis=None):
    y=ret.apply([0,1,0]);fore=unit(fore)
    if axis is None:return R.from_rotvec(.60*aim(y,fore).as_rotvec())*ret
    a=unit(axis); Y=y-a*(y@a); F=fore-a*(fore@a)
    # Avoid rolling a nearly end-on wrist when tiny tracking noise changes sign.
    lim=.96*smooth((np.linalg.norm(F)-.12)/.34)
    roll=np.clip(np.arctan2(a@np.cross(Y,F),Y@F),-1.20,1.20)*lim
    return R.from_rotvec(a*roll)*ret

for clip,hit in zip(g['animations'],[1.58,2.85,2.32]):
    ro={};mv={}
    for c in clip['channels']:
        t=c['target'];sm=clip['samplers'][c['sampler']];clock=arr(sm['input']).ravel(); vals=arr(sm['output'])
        (ro if t['path']=='rotation' else mv)[t['node']]=(clock,vals)
    original={i:Slerp(t,R.from_quat(q)) for i,(t,q) in ro.items()}
    originals={i:T(i) for i in range(len(ns))};end=max(t[-1] for t,_ in ro.values())
    ts, values=ro[24]
    right_open=[int(k) for k in patch['angles'] if 28<=int(k)<48] if clip['name']=='Moses_Sea' else []
    changed=[24,25,26,48,*right_open]
    baked={i:[] for i in changed}
    for s in ts:
        qr=[ROT(i) for i in range(len(ns))];tr=[originals[i] for i in range(len(ns))]
        for i,sp in original.items():qr[i]=sp(np.clip(s,sp.times[0],sp.times[-1]))
        for i,(t,v) in mv.items():tr[i]=np.array([np.interp(s,t,v[:,k]) for k in range(3)])
        l,p=world(24);r,rp=world(48)
        axis=(l*ROT(68)).apply([0,1,0])
        lift=smooth((p[1]-1.38)/.45)
        if clip['name']=='Moses_Plague':
            # Reach outward and then angle down into the pre-existing release.
            lift*=1.12
        # Shift the raised wrist slightly out and forward to expose eyes and
        # elbow. Neutral grip and horizontal strike do not get this correction.
        if lift>0.0001:left_elbow(p+lift*np.array([.065,-.155,.032]))
        tilt=lift*(.22 if clip['name']=='Moses_Sea' else .29)
        aim_axis=unit(axis+tilt*np.array([.68,-.16,.73]))
        l=aim(axis,aim_axis)*l
        setworld(24,align_wrist(l,world(24)[1]-world(25)[1],aim_axis))
        setworld(48,align_wrist(r,rp-world(49)[1]))
        if right_open:
            opening=.65*smooth((s-.8)/1.75)*smooth((end-s)/.66)
            for i in right_open:qr[i]=qr[i]*R.from_rotvec(opening*(qr[i].inv()*base[i]).as_rotvec())
        for i in changed:
            q=qr[i].as_quat()
            if baked[i] and q@baked[i][-1]<0:q=-q
            baked[i].append(q)
    clock=next(sm['input'] for c in clip['channels'] if c['target']['node']==24 for sm in [clip['samplers'][c['sampler']]])
    for i in changed:
        output=add(baked[i],'VEC4')
        oldchan=next((c for c in clip['channels'] if c['target']['node']==i and c['target']['path']=='rotation'),None)
        if oldchan:clip['samplers'][oldchan['sampler']]['output']=output
        else:
            clip['channels'].append(dict(sampler=len(clip['samplers']),target=dict(node=i,path='rotation')))
            clip['samplers'].append(dict(input=clock,output=output,interpolation='LINEAR'))
g['buffers'][0]['byteLength']=len(buf)
j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
Path('web/mosesCast143.glb').write_bytes(struct.pack('<4sIII4s',b'glTF',2,len(j)+28+len(buf),len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
