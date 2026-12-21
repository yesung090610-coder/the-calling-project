"""Rebake only the v156 Plague clip as an articulated overhead downstroke."""
import json, struct, subprocess
from pathlib import Path
import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.spatial.transform import Rotation as R, Slerp

b=subprocess.check_output(['git','show','f89bf1efc3da78385e3051dc1578c717ccf35721:web/mosesCast143.glb'])
n=struct.unpack_from('<I',b,12)[0];g=json.loads(b[20:20+n]);buf=bytearray(b[28+n:])
ns=g['nodes'];par={c:i for i,k in enumerate(ns) for c in k.get('children',[])}
clip=next(a for a in g['animations'] if a['name']=='Moses_Plague')
def arr(i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
    return np.frombuffer(buf,'<f4',count=a['count']*{'SCALAR':1,'VEC3':3,'VEC4':4}[a['type']],
        offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(a['count'],-1).copy()
def add(values,kind):
    a=np.asarray(values,dtype='<f4');of=len(buf);buf.extend(a.tobytes())
    g['bufferViews'].append(dict(buffer=0,byteOffset=of,byteLength=a.nbytes))
    ac=dict(bufferView=len(g['bufferViews'])-1,componentType=5126,count=len(a),type=kind)
    if kind=='SCALAR':ac.update(min=[float(a.min())],max=[float(a.max())])
    g['accessors'].append(ac);return len(g['accessors'])-1
def unit(a):return np.asarray(a)/np.linalg.norm(a)
def aim(a,b):
    a,b=unit(a),unit(b)
    return R.from_quat([*np.cross(a,b),1+a@b])
def ease(x):
    x=np.clip(x,0,1);return x*x*(3-2*x)
def euler(x,y,z):return R.from_euler('xyz',[x,y,z],degrees=True)
rest=[R.from_quat(nd.get('rotation',[0,0,0,1])) for nd in ns]
loc=[np.array(nd.get('translation',[0,0,0]),float) for nd in ns]
ro={};mv={}
for ch in clip['channels']:
    target=ch['target'];i=target['node'];s=clip['samplers'][ch['sampler']];t=arr(s['input']).ravel();v=arr(s['output'])
    if target['path']=='rotation':ro[i]=Slerp(t,R.from_quat(v))
    else:mv[i]=(t,v)
def pose(t):
    q=rest.copy();p=loc.copy()
    for i,curve in ro.items():q[i]=curve(np.clip(t,curve.times[0],curve.times[-1]))
    for i,(axis,v) in mv.items():p[i]=np.array([np.interp(t,axis,v[:,d]) for d in range(3)])
    return q,p
def at(i):
    if i not in par:return q[i],p[i]
    r,a=at(par[i]);return r*q[i],a+r.apply(p[i])
def world(i,r):q[i]=at(par[i])[0].inv()*r
def limb(i,j,k,goal,pole):
    r,h=at(i);s,m=at(j);_,f=at(k)
    u,v=m-h,f-m;axis=unit(goal-h);perp=unit(pole-h-axis*(axis@(pole-h)))
    L=np.clip(np.linalg.norm(goal-h),abs(np.linalg.norm(u)-np.linalg.norm(v))+.001,np.linalg.norm(u)+np.linalg.norm(v)-.0003)
    span=(u@u-v@v+L*L)/(2*L)
    joint=h+span*axis+np.sqrt(max(0,u@u-span*span))*perp
    world(i,aim(u,joint-h)*r)
    s,m=at(j);_,now=at(k);world(j,aim(now-m,h+axis*L-m)*s)

q,p=pose(0)
feet={i:at(i) for i in [57,62]}
hit=2.32
tkey=[0,.65,1.12,1.62,1.94,2.10,2.17,2.24,hit,2.365,2.43,2.52,2.67,2.84,3.02,3.22]
curve=lambda v:PchipInterpolator(tkey,v,axis=0)
body=curve([0,0,-.12,-.42,-.55,-.52,-.3,.25,1,.94,.73,.39,-.1,-.1,0,0])
sink=curve([0,0,.04,.15,.18,.24,.30,.57,1,.99,.68,.40,.20,.12,0,0])
reach=curve([[.41,1.25,.29],[.42,1.37,.31],[.50,1.55,.36],[.47,1.75,.40],
    [.46,1.78,.40],[.45,1.77,.39],[.44,1.72,.43],[.38,1.53,.51],[.285,1.28,.57],
    [.277,1.265,.575],[.29,1.28,.57],[.33,1.37,.51],[.38,1.43,.46],[.40,1.42,.40],[.41,1.29,.34],[.41,1.25,.29]])
shaft=curve([[.16,.94,.28],[.22,.91,.33],[.24,.90,.36],[.24,.90,.40],
    [.22,.89,.44],[.225,.883,.45],[.40,.75,.54],[.55,.38,.75],[.52,-.36,.77],
    [.52,-.40,.77],[.54,-.35,.76],[.57,-.08,.81],[.48,.37,.73],[.25,.74,.57],[.18,.91,.37],[.16,.94,.28]])
keys=sorted(set(tkey+np.linspace(0,3.22,195).tolist()))
tracks={i:[] for i in ro};hips=[]
for t in keys:
    q,p=pose(t)
    mix=ease((t-.34)/.78)*ease((3.19-t)/.56);d=float(body(t));h=float(sink(t))
    if mix>.00001:
        left,lp=at(24);right,rp=at(48)
        r,hp=at(65);world(65,euler(4*d,15*d,-3*d)*r)
        p[65]+=at(par[65])[0].inv().apply(np.array([-.044*d,-.069*h,.107*d]))
        for i in [59,64]:
            foot,a=feet[i-2]
            limb(i,i-1,i-2,a,a+[.06 if i==59 else -.07,.3,.48])
            world(i-2,foot)
        for i,(pitch,yaw) in zip([54,53,52],[(6*d,7*d),(3*d,5*d),(2*d,3*d)]):
            r,x=at(i);world(i,euler(pitch,yaw,-1.7*d)*r)
        r,x=at(2);world(2,euler(-2*d,-6*d,0)*r)
        lp=lp*(1-mix)+reach(t)*mix
        limb(26,25,24,lp,np.array([.61,1.19,-.13]))
        prop=left*rest[68]
        current=prop.apply([0,1,0])
        direction=unit(current*(1-mix)+unit(shaft(t))*mix)
        left=aim(current,direction)*left
        y=left.apply([0,1,0]);v=unit(at(24)[1]-at(25)[1]);Y=y-direction*(direction@y);V=v-direction*(direction@v)
        roll=np.clip(np.arctan2(direction@np.cross(Y,V),Y@V),-1.12,1.12)*mix*ease((np.linalg.norm(V)-.12)/.37)
        world(24,R.from_rotvec(direction*roll)*left)
        back=rp*(1-mix)+np.array([-.235-.053*d,1.27-.085*d,.25-.073*d])*mix
        limb(50,49,48,back,np.array([-.50,1.05,-.12]))
        f=unit(at(48)[1]-at(49)[1]);adj=aim(right.apply([0,1,0]),f)
        world(48,R.from_rotvec(adj.as_rotvec()*mix*.71)*right)
        lag=float(body(max(0,t-.06)))-d
        q[69]=q[69]*euler(7*lag,2*d,1*lag)
        q[70]=q[70]*euler(-11*lag,4*d,-3*lag)
    for i,rows in tracks.items():
        v=q[i].as_quat()
        if rows and rows[-1]@v<0:v=-v
        rows.append(v)
    hips.append(p[65])
clock=add(keys,'SCALAR')
for ch in clip['channels']:
    i=ch['target']['node'];movement=ch['target']['path']=='translation'
    clip['samplers'][ch['sampler']].update(input=clock,output=add(hips if movement else tracks[i],'VEC3' if movement else 'VEC4'))
g['buffers'][0]['byteLength']=len(buf)
js=json.dumps(g,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
Path('web/mosesCast143.glb').write_bytes(struct.pack('<4sIII4s',b'glTF',2,len(js)+28+len(buf),len(js),b'JSON')+js+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
