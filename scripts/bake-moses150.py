import numpy as np,json,struct
from scipy.spatial.transform import Rotation as R
b=__import__('subprocess').check_output(['git','show','759dc37:web/mosesCast143.glb']); n=struct.unpack_from('<I',b,12)[0];g=json.loads(b[20:20+n]);buf=bytearray(b[28+n:])
def arr(i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
 return np.frombuffer(buf,{5126:'f',5123:'H',5121:'B',5125:'I'}[a['componentType']],offset=v.get('byteOffset',0)+a.get('byteOffset',0),count=a['count']*dict(VEC4=4,VEC3=3,SCALAR=1,MAT4=16)[a['type']]).reshape(a['count'],-1).copy()
s=g['skins'][0];ns=g['nodes'];at=g['meshes'][0]['primitives'][0]['attributes'];p=arr(at['POSITION']);ib=arr(s['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1);bind=np.linalg.inv(ib)
# Bake all overlap and two-bone IK offline. Runtime only interpolates local poses.
from scipy.interpolate import PchipInterpolator
from scipy.spatial.transform import Slerp
def add(a,kind):
 a=np.asarray(a,dtype='<f4'); offset=len(buf);buf.extend(a.tobytes())
 g['bufferViews'].append(dict(buffer=0,byteOffset=offset,byteLength=a.nbytes))
 d=dict(bufferView=len(g['bufferViews'])-1,componentType=5126,count=len(a),type=kind)
 if kind=='SCALAR':d.update(min=[float(a.min())],max=[float(a.max())])
 g['accessors'].append(d)
 return len(g['accessors'])-1
def rotation(i):return R.from_quat(ns[i].get('rotation',[0,0,0,1]))
def mat(i):return bind[s['joints'].index(i)].astype(float)
def pos(i):return mat(i)[:3,3]
def rot(i):return R.from_matrix(mat(i)[:3,:3])
x,y,z=p.T
def ramp(a):return np.clip(a,0,1)
weights=arr(at['WEIGHTS_0']);joints=arr(at['JOINTS_0'])
extra=[]
def hinge(name,parent,pivot,mask):
 # Smoothly redistribute a fraction of each vertex's four influences.
 m=mat(parent);local=np.linalg.solve(m,[*pivot,1])[:3]
 ns[parent]['children'].append(len(ns))
 ns.append(dict(name=name,translation=local.tolist(),rotation=rot(parent).inv().as_quat().tolist()))
 joint=len(s['joints']);s['joints'].append(len(ns)-1)
 inv=np.eye(4);inv[:3,3]=-np.array(pivot);extra.append(inv)
 rows=np.where(mask>.002)[0];assert len(rows)>10
 print(name,len(rows))
 w=weights[rows]*(1-mask[rows,None]);idx=w.argmin(1)
 w[np.arange(len(rows)),idx]=mask[rows];joints[rows,idx]=joint
 weights[rows]=w/w.sum(1,keepdims=True)
 return len(ns)-1
beard=hinge('BeardSwing',2,[0,1.64,.10],ramp((1.66-y)*11)*ramp((y-1.35)*12)*ramp((z-.095)*18)*ramp((.145-abs(x))*19)*.65)
robe=hinge('RobeTrail',65,[0,1.02,-.10],ramp((1-y)*3)*ramp((y-.09)*6)*ramp((-z-.035)*12)*.32)
for name,values in [('JOINTS_0',joints),('WEIGHTS_0',weights)]:
 a=g['accessors'][at[name]];v=g['bufferViews'][a['bufferView']];start=v.get('byteOffset',0)+a.get('byteOffset',0)
 buf[start:start+values.nbytes]=values.tobytes()
s['inverseBindMatrices']=add(np.concatenate([ib,extra]).transpose(0,2,1),'MAT4')
def norm(a):return a/np.linalg.norm(a)
def align(a,b):
 a,b=norm(a),norm(b)
 return R.from_quat([*np.cross(a,b),1+a@b])
def leg(i,delta,shift):
 # Preserve both ankle positions and foot orientations during weight transfer.
 h,k,f=map(pos,[i,i-1,i-2]);target=pos(65)+delta.apply(h-pos(65))+shift
 u,v=k-h,f-k;axis=norm(f-target);dist=np.linalg.norm(f-target)
 pole=norm(u-axis*(axis@u));along=(u@u-v@v+dist**2)/(2*dist)
 knee=target+axis*along+pole*np.sqrt(max(0,u@u-along**2))
 thigh=align(u,knee-target)*rot(i);shin=align(v,f-knee)*rot(i-1)
 return {i:(delta*rot(65)).inv()*thigh,i-1:thigh.inv()*shin,i-2:shin.inv()*rot(i-2)}
for clip,hit,power in zip(g['animations'],[1.58,2.85,2.32],[.8,1.12,1.]):
 old={}
 for ch in clip['channels']:
  sam=clip['samplers'][ch['sampler']]
  old[ch['target']['node']]=Slerp(arr(sam['input']).ravel(),R.from_quat(arr(sam['output'])))
 end=float(old[2].times[-1]);times=np.unique(np.float32([*np.arange(0,end-.001,1/30),hit,hit+.065,end])).astype(float)
 # Gather, lift, brace, cast, hold, recoil, release.
 keys=[0,.26*hit,.6*hit,hit-.29,hit,hit+.065,hit+.18,hit+.42,end]
 drive=PchipInterpolator(keys,[0,-.55,.2,-.78,1,1,.58,-.1,0])
 bend=PchipInterpolator(keys,[0,.6,.04,.35,.85,.85,1,.21,0])
 tracks={}
 for t in times:
  d=drive(t)*power;c=bend(t)*power
  lag=(drive(max(0,t-.105))-drive(t))*power*min(1,(end-t)/.18)
  phase=t if t<=hit else hit+max(0,t-hit-.065)*(end-hit)/(end-hit-.065)
  q={i:curve(min(phase,curve.times[-1])) for i,curve in old.items()}
  def turn(i,a,b,c):q[i]=q.get(i,rotation(i))*R.from_euler('xyz',[a,b,c],degrees=True)
  delta=R.from_euler('xyz',[1.7*d,5*d,-1.3*d],degrees=True)
  shift=np.array([.017*d,-.046*c,.044*d])
  q[65]=rotation(67).inv()*delta*rot(65)
  for i in [59,64]:q.update(leg(i,delta,shift))
  turn(54,2*d,1.6*d,0);turn(53,1.8*d,0,-d);turn(52,-c,1.2*d,0)
  turn(3,-1.8*d,0,0);turn(2,-2*d,2*drive(min(end,t+.085))*min(1,t/.1),0)
  turn(27,0,-2*d,1.8*d);turn(25,0,2*lag,0);turn(24,1.8*lag,0,1.1*lag)
  turn(51,0,3*d,-3*d);turn(50,0,2*d,-2*d);turn(49,2*lag,0,0)
  turn(beard,7*lag,0,2*lag);turn(robe,-9*lag,4*d,3*lag)
  for i,r in q.items():tracks.setdefault(i,[]).append(r.as_quat())
  tracks.setdefault('shift',[]).append(ns[65]['translation']+rotation(67).inv().apply(shift))
 clip.update(channels=[],samplers=[]);clock=add(times,'SCALAR')
 for i,values in tracks.items():
  trans=i=='shift';values=np.array(values)
  if not trans:
   for k in range(1,len(values)):
    if values[k]@values[k-1]<0:values[k]*=-1
  clip['channels'].append(dict(sampler=len(clip['samplers']),target=dict(node=65 if trans else i,path='translation' if trans else 'rotation')))
  clip['samplers'].append(dict(input=clock,output=add(values,'VEC3' if trans else 'VEC4'),interpolation='LINEAR'))
g['buffers'][0]['byteLength']=len(buf)
js=json.dumps(g,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
open('web/mosesCast143.glb','wb').write(struct.pack('<4sIII4s',b'glTF',2,len(js)+28+len(buf),len(js),b'JSON')+js+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
