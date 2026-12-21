"""Bake a planted battle guard and a short crook sweep into a small independent track.
Run from the project root (numpy and scipy). The shipped mesh, materials, skills,
rest skeleton and skill preview are not modified. No IK runs on the device.
"""
import base64, json, struct
from pathlib import Path
import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.spatial.transform import Rotation as R

src=Path('web/mosesCast143.glb').read_bytes()
n=struct.unpack_from('<I',src,12)[0]; g=json.loads(src[20:20+n]); buf=src[28+n:]
ns=g['nodes']; par={c:i for i,nd in enumerate(ns) for c in nd.get('children',[])}
def values(i):
    a=g['accessors'][i]; v=g['bufferViews'][a['bufferView']]
    return np.frombuffer(buf,'<f4',count=a['count']*{'VEC3':3,'VEC4':4}[a['type']],
        offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(a['count'],-1)
q0={i:R.from_quat(nd.get('rotation',[0,0,0,1])) for i,nd in enumerate(ns)}
t0={i:np.array(nd.get('translation',[0,0,0]),float) for i,nd in enumerate(ns)}
for ch in g['animations'][0]['channels']:
    i=ch['target']['node']; val=values(g['animations'][0]['samplers'][ch['sampler']]['output'])[0]
    if ch['target']['path']=='rotation':q0[i]=R.from_quat(val)
    else:t0[i]=val.astype(float)
def world(i):
    if i not in par:return q[i],tr[i]
    r,p=world(par[i]); return r*q[i],p+r.apply(tr[i])
def unit(v):return np.array(v)/np.linalg.norm(v)
def aim(a,b):
    a,b=unit(a),unit(b);return R.from_quat([*np.cross(a,b),1+a@b])
def euler(x=0,y=0,z=0):return R.from_euler('xyz',[x,y,z],degrees=True)
def wrist_release(r, fore, axis=None, amount=.82, limit=49):
    y=r.apply([0,1,0]);fore=unit(fore)
    if axis is None:return R.from_rotvec(amount*aim(y,fore).as_rotvec())*r
    axis=unit(axis);u=y-axis*(axis@y);v=fore-axis*(axis@fore)
    if np.linalg.norm(v)<.06:return r
    turn=np.arctan2(axis@np.cross(u,v),u@v)*amount
    return R.from_rotvec(axis*np.clip(turn,-np.deg2rad(limit),np.deg2rad(limit)))*r
def setworld(i,r):q[i]=world(par[i])[0].inv()*r
def limb(i,j,k,end,pole):
    """Use the hand/ankle as a world goal, with an anatomical elbow/knee pole."""
    r,h=world(i); s,m=world(j); _,f=world(k); end=np.asarray(end)
    u=m-h; v=f-m; axis=unit(end-h); dist=np.clip(np.linalg.norm(end-h),abs(np.linalg.norm(u)-np.linalg.norm(v))+.001,np.linalg.norm(u)+np.linalg.norm(v)-.0005)
    side=unit(pole-h-axis*(axis@(pole-h))); along=(u@u-v@v+dist**2)/(2*dist)
    middle=h+axis*along+side*np.sqrt(max(0,u@u-along**2))
    setworld(i,aim(u,middle-h)*r); current,now=world(j); _,tip=world(k)
    setworld(j,aim(tip-now,h+axis*dist-now)*current)
q=q0.copy();tr=t0.copy();original={i:world(i) for i in range(len(ns))}
# Time in milliseconds. The player maps the contact at 175 to the actual event.
# Torso gathers before the arm; the tip lingers through contact even at 2x.
keys=[0,55,98,135,175,213,258,323,385]
cur=lambda vals:PchipInterpolator(keys,vals,axis=0)
coil=cur([0,-.48,-1,-.54,1,1,.58,-.09,0]); hand=cur([0,-.32,-1,-.82,1,1,.72,-.04,0])
lower=cur([0,.15,.5,.79,1,.85,.68,.12,0])
# Cast the crook diagonally past the lead shoulder. Preserve the wrist-local grip.
wrist=cur([[.39,1.25,.30],[.42,1.36,.25],[.43,1.52,.19],[.39,1.48,.24],
           [.245,1.31,.49],[.245,1.305,.49],[.30,1.22,.43],[.39,1.215,.325],[.39,1.25,.30]])
crook=cur([[.08,.93,.36],[-.02,.985,.12],[-.11,.94,-.32],[-.06,.98,-.165],[.17,.34,.925],
           [.17,.34,.925],[.10,.53,.84],[.02,.88,.45],[.08,.93,.36]])
joints=[65,59,58,57,64,63,62,54,53,52,3,2,27,26,25,24,51,50,49,48,69,70]
times=sorted(set(keys+list(range(0,386,5))))
tracks=[[] for _ in range(len(joints)+1)]
for ms in times:
    q=q0.copy();tr=t0.copy();v=float(coil(ms));a=float(hand(ms));c=float(lower(ms))
    tr[65]=t0[65]+np.array([.004-.047*v,-.066-.053*c,.009+.106*v])
    setworld(65,euler(3+5*v,9+16*v,-3*v)*original[65][0])
    for i,x,z in [(59,.033,.106),(64,-.036,-.108)]:
        target=original[i-2][1]+[x,0,z]
        limb(i,i-1,i-2,target,target+np.array([x*1.3,.35,.46]))
        setworld(i-2,euler(0,14 if i==59 else -6,0)*original[i-2][0])
    for i,dx,dy,dz in [(54,3+3*v,-4+12*v,1-4*v),(53,0,2+7*v,0),(52,-1,1+6*v,-1)]:
        r,p=world(i);setworld(i,euler(dx,dy,dz)*r)
    # Keep the eyes on the enemies while the shoulders turn through the stroke.
    setworld(2,euler(3-.8*v,13+3*v,-2+1.5*v)*original[2][0])
    for i,pull in [(27,-1),(51,1)]:
        r,p=world(i);setworld(i,euler(0,pull*3*v,2*pull*c)*r)
    limb(26,25,24,wrist(ms),np.array([.69,1.13,-.02-.1*v]))
    base=original[68][0]; desired=aim(base.apply([0,1,0]),crook(ms))*base
    r=desired*q0[68].inv();setworld(24,wrist_release(r,world(24)[1]-world(25)[1],desired.apply([0,1,0]),amount=.96,limit=70))
    # Natural free hand at the outer waist; it gives a small counter-torque
    # instead of being pinned to the chest. The wrist follows the forearm.
    limb(50,49,48,[-.233-.072*a,1.162-.038*a,.182-.047*a],np.array([-.49,1.12,-.16]))
    r=euler(7,-6-12*a,2+3*a)*original[48][0]
    setworld(48,wrist_release(r,world(48)[1]-world(49)[1],amount=.78))
    lag=float(coil(max(0,ms-35)))-v
    q[69]=q0[69]*euler(4*lag,3*v,1*lag);q[70]=q0[70]*euler(-6*lag,2*v,-2*lag)
    for store,i in zip(tracks,joints):
        vq=q[i].as_quat();store.append(-vq if store and store[-1]@vq<0 else vq)
    tracks[-1].append(tr[65])
def packed(track):
    data=np.array(track);scale=20000;assert abs(data).max()*scale<32767
    return base64.b64encode(np.round(data*scale).astype('<i2').tobytes()).decode()
js="""// Generated by scripts/bake-moses-guard155.py; normalized local rig tracks.
// The combat renderer interpolates these directly. No idle loop, IK, or extra draw passes.
export function makeGuard155(){
 const t=Float32Array.from(TIME,v=>v/1000),nodes=NODES,src=PACKED
 const tracks=src.map((s,k)=>{
  const bytes=atob(s),v=new Float32Array(bytes.length/2);
  for(let i=0;i<v.length;i++){const n=bytes.charCodeAt(2*i)|(bytes.charCodeAt(2*i+1)<<8);v[i]=(n<<16>>16)/20000}
  return {node:nodes[k],move:k===nodes.length-1,t,q:v}
 })
 return {tracks,end:.385}
}
"""
Path('web/mosesGuard155.js').write_text(js.replace('TIME',json.dumps(times)).replace('NODES',json.dumps(joints+[65])).replace('PACKED',json.dumps([packed(rows) for rows in tracks])))
