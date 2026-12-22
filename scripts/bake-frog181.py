#!/usr/bin/env python3
"""Bind and animate the owner's existing textured Meshy frog. No external services.
Usage: python scripts/bake-frog181.py original.glb web/frogRig181.glb
Dependencies numpy, scipy and Pillow. Source coordinates: +Y up, +Z muzzle.
"""
import argparse, hashlib, io, json, struct
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.spatial.transform import Rotation
from scipy.sparse import coo_matrix, diags
from scipy.sparse.linalg import spsolve

SOURCE_SHA = '90341a9ae816e680993b5c442bb66edcef21925d3e150efcc3348f2e6213b4a6'
TASK = '01a29b8c-14f2-7427-ac0f-c454e2d8c3fb'
# Root pelvis; shoulder, elbow and wrist; hip, knee and ankle. These are
# measured on the original four views, not inferred from vertical human limbs.
NAMES = ['Pelvis'] + [f'{side}_{limb}_{bone}' for side in ['L','R']
                     for limb,bones in [('Fore',('Shoulder','Elbow','Wrist')),
                                        ('Hind',('Hip','Knee','Ankle'))] for bone in bones]
PARENTS = [-1,0,1,2,0,4,5,0,7,8,0,10,11]
REST = np.array([[0,-.145,-.24]] + [[sign*x,y,z] for sign in [1,-1] for x,y,z in [
    (.367,-.075,.408),(.464,-.237,.229),(.443,-.482,.418),
    (.298,-.182,-.556),(.665,-.247,-.212),(.326,-.454,-.779)]])
# 0..0.26 preparation, 0.26..0.78 flight, .78..1 settle. Front fingertips
# pin at .78; hind toes finish at .935, rather than the whole mesh landing rigidly.
# time, pelvisY, pelvisZ, pitch, fore wrist dy/dz, fore foot pitch,
# hind ankle dy/dz, hind toes pitch (degrees).
KEY = np.array([
    [0,    0,     0,    0,    0,    0,   0,    0,    0,    0],
    [.085,-.035, -.02,  2,    0,    0,   0,    0,    0,    0],
    [.165,-.050, -.065, 1,    0,    0,   0,    0,    0,    0],
    [.229,-.032, -.018,-2,   .038, .02,-10,    0,   -.008, 0],
    [.260, .064,  .043,-13,  .24,  .09,-19,    .012,-.090, 8],
    [.350, .116,  .114,-16,  .30,  .193,-25,   .19, -.33, -9],
    [.438, .108,  .129,-9,   .34,  .228,-17,   .29, -.31, -18],
    [.534, .066,  .105,-2,   .22,  .151,  4,   .32, -.21, -12],
    [.634, .037,  .107, 3,   .19,  .260,  2,   .37,  .08, -8],
    [.725, .055,  .101, 7,   .103, .325,  2,   .318, .098,-8],
    [.780, .073,  .100, 8,    0,   .248,  0,   .26,  .055,-3],
    [.835,-.013,  .055, 1,    0,   .248,  0,   .15,  .025,-3],
    [.891,-.051,  .024, 0,    0,   .248,  0,   .043,-.02, -2],
    [.935,-.041,  .032,-1,    0,   .248,  0,    0,    0,    0],
    [.972,-.016,  .026,-1,   .019, .148, -6,    0,    0,    0],
    [1,    0,     0,    0,    0,    0,    0,    0,    0,    0],
]);


def unpack(src):
    b=Path(src).read_bytes()
    assert hashlib.sha256(b).hexdigest()==SOURCE_SHA, 'Use exactly the documented original frog GLB'
    size=struct.unpack_from('<I',b,12)[0]; g=json.loads(b[20:20+size]); chunk=b[28+size:]
    def bv(i):
        q=g['bufferViews'][i]; start=q.get('byteOffset',0)
        return chunk[start:start+q['byteLength']]
    def a(i):
        p=g['accessors'][i]; C={5123:'<u2',5126:'<f4'}[p['componentType']]; n={'SCALAR':1,'VEC2':2,'VEC3':3}[p['type']]
        return np.frombuffer(bv(p['bufferView']),dtype=C,offset=p.get('byteOffset',0), count=p['count']*n).reshape(-1,n)
    p=g['meshes'][0]['primitives'][0]; x=p['attributes']
    return g,bv,a(x['POSITION']),a(x['NORMAL']),a(x['TEXCOORD_0']),a(p['indices']).reshape(-1,3)


def smooth(lo,hi,v):
    t=np.clip((v-lo)/(hi-lo),0,1)
    return t*t*(3-2*t)


def sd(p,a,b):
    d=b-a
    return np.linalg.norm(p-a-np.clip(((p-a)*d).sum(1)/(d@d),0,1)[:,None]*d,axis=1)


def limb_weights(vertices,triangles):
    # Process coincident seam vertices once, so texture seams do not split in motion.
    _,uid,reverse=np.unique(np.round(vertices,5),axis=0,return_index=True,return_inverse=True)
    p=vertices[uid].astype(float); x,y,z=p.T; ax=np.abs(x); weights=np.zeros((len(p),len(REST)))
    for sign,fore,hind in [(1,1,4),(-1,7,10)]:
        side=smooth(.075,.22,sign*x); fx=sign*x
        fore_mask=side*smooth(.157,.284,z)*smooth(.245,.412,ax)*smooth(.785,.583,fx)*smooth(.155,-.085,y)
        fore_toes=smooth(-.445,-.517,y)*smooth(.254,.367,z)*smooth(.145,.213,ax)*smooth(.765,.563,fx)*side
        fore_mask=np.maximum(fore_mask,fore_toes*.994)
        forms=[sd(p,REST[fore],REST[fore+1]),sd(p,REST[fore+1],REST[fore+2]),
               sd(p,REST[fore+2],np.array([sign*.415,-.535,.666]))]
        f=np.column_stack(forms); f[:,2]-=.115*fore_toes
        f=np.exp(-((f-f.min(1)[:,None])/.104)**2)
        weights[:,fore:fore+3]=fore_mask[:,None]*f/f.sum(1)[:,None]
        hind_side=smooth(.265,.454,fx)*smooth(.245,-.030,z)*smooth(.105,-.118,y)
        hind_ank=smooth(.18,.29,fx)*smooth(-.56,-.75,z)*smooth(-.25,-.42,y)
        hind_toes=smooth(-.430,-.517,y)*smooth(.32,.50,fx)*smooth(.268,.178,z)*smooth(-.74,-.506,z)
        hm=np.maximum.reduce([hind_side,hind_ank*.99,hind_toes*.997])*(1-fore_mask)
        h=np.column_stack([sd(p,REST[hind],REST[hind+1]),sd(p,REST[hind+1],REST[hind+2]),
                sd(p,REST[hind+2],np.array([sign*.797,-.549,.127]))]);h[:,0]-=.07*smooth(-.345,-.18,y)*smooth(.43,.60,fx);h[:,2]-=.17*hind_toes
        f=np.exp(-((h-h.min(1)[:,None])/.105)**2)
        weights[:,hind:hind+3]=hm[:,None]*f/f.sum(1)[:,None]
    weights[:,0]=np.maximum(0,1-weights.sum(1)); weights/=weights.sum(1)[:,None]
    # Geometry-aware diffusion stabilizes the ambiguous crotch and the
    # touching toes. The dominant eye/back and toe vertices stay constrained.
    tris=reverse[triangles]; e=np.vstack([tris[:,[0,1]],tris[:,[1,2]],tris[:,[2,0]]]); e=np.unique(np.vstack([e,e[:,::-1]]),axis=0)
    e=e[e[:,0]!=e[:,1]]; aa,bb=e.T
    distances=np.linalg.norm(p[aa]-p[bb],axis=1); strength=.042/np.maximum(.018,distances)
    mat=coo_matrix((strength,(aa,bb)),shape=(len(p),len(p))).tocsr()
    c=weights.max(1); hard=np.where(c>.89,1.25+5*(c-.89)/.11,.48)
    between_paws=(abs(x)>.29)&(abs(x)<.53)&(y<-.43)&(z>.05)&(z<.28)
    hard[between_paws]*=.32
    deg=np.asarray(mat.sum(1))[:,0]
    weights=np.maximum(0,spsolve(diags(hard+deg)-mat,weights*hard[:,None]));weights/=weights.sum(1)[:,None]
    indices=np.argsort(weights,axis=1)[:,-4:][:,::-1].astype('u1'); ws=np.take_along_axis(weights,indices,axis=1)
    q=ws/ws.sum(1)[:,None]*255; w=np.floor(q).astype('u1'); remain=255-w.sum(1)
    score=np.argsort(q-w,axis=1)[:,::-1]
    for col in range(3):
        rows=np.where(remain>col)[0]; w[rows,score[rows,col]]+=1
    assert np.all(w.sum(1)==255)
    return indices[reverse],w[reverse]


def unit(v):return v/max(1.e-12,np.linalg.norm(v))


def between(a,b):
    a,b=unit(a),unit(b); c=np.cross(a,b); d=np.clip(a@b,-1,1)
    if d<-.999999: return Rotation.from_rotvec(np.pi*unit(np.cross(a,[1,0,0] if abs(a[0])<.75 else [0,1,0])))
    return Rotation.from_quat([*c,d+1])


def pose(t,style):
    # Piecewise Hermite with muted slopes through toe contact. Build samples
    # densely enough for local glTF quaternion interpolation between key poses.
    i=min(len(KEY)-2,np.searchsorted(KEY[:,0],t,side='right')-1); a,b=KEY[i],KEY[i+1]
    f=smooth(0,1,(t-a[0])/(b[0]-a[0])); k=(a[1:]*(1-f)+b[1:]*f).copy()
    if style=='Scatter':
        k*=np.array([.82,.77,.82,.82,.82,.86,.82,.81,.84])
    dy,dz,pitch,fy,fz,fp,hy,hz,hp=k
    r=[Rotation.identity() for _ in REST]; at=REST.copy(); trans=REST.copy()
    for k in range(1,len(REST)):trans[k]-=REST[PARENTS[k]]
    r[0]=Rotation.from_euler('x',pitch,degrees=True); at[0]+=np.array([0,dy,dz]); trans[0]=at[0]
    for ix,y,z,fpitch in [(1,fy,fz,fp),(4,hy,hz,hp),(7,fy,fz,fp),(10,hy,hz,hp)]:
        sign=1 if ix<7 else -1
        isfore=ix in (1,7)
        a=at[0]+r[0].apply(REST[ix]-REST[0]); a0,b0,c0=REST[ix:ix+3]
        air=np.sin(np.pi*smooth(.260,.780,t))**1.25
        diff=.029 if style=='Leap' else .048
        v=np.array([sign*(diff*air if isfore else -.055*air), y+sign*.036*air, z+sign*.032*air])
        if not isfore:v[0]+=sign*.17*air*smooth(-.23,-.42,z)
        c=c0+v; u=unit(c-a); d=float(np.linalg.norm(c-a))
        D,E=np.linalg.norm(b0-a0),np.linalg.norm(c0-b0); d=np.clip(d,abs(D-E)+1e-5,D+E-1e-5); c=a+d*u
        dot=(D*D-E*E+d*d)/(2*d)
        pole=r[0].apply(b0-a0)+np.array([sign*.075*air,.012*air,-.03*air])
        b=a+u*dot+unit(pole-u*(pole@u))*np.sqrt(max(0,D*D-dot*dot))
        at[ix:ix+3]=[a,b,c]
        r[ix]=between(b0-a0,b-a);r[ix+1]=between(c0-b0,c-b)
        flick=smooth(.275,.404,t)*(1-smooth(.455,.61,t))
        yaw=(7*air if isfore else (72 if style=='Leap' else 57)*flick+9*air)
        r[ix+2]=Rotation.from_euler('xy',[fpitch,sign*yaw],degrees=True)
    return trans,np.array([(r[p].inv()*r[i] if p>=0 else r[i]).as_quat() for i,p in enumerate(PARENTS)])


def bake(source,dest):
    original,bv,p,n,uv,tri=unpack(source); joints,weights=limb_weights(p,tri)
    g={'asset':{'version':'2.0','generator':'THE CALLING · manual frog deformation'},'scene':0,
       'scenes':[{'nodes':[0,1]}], 'nodes':[{'name':'Textured Meshy frog','mesh':0,'skin':0}],
       'materials': [{'name':'Original olive frog skin','doubleSided':False,'normalTexture':{'index':1,'scale':.46},
          'pbrMetallicRoughness':{'baseColorTexture':{'index':0},'metallicRoughnessTexture':{'index':2},'metallicFactor':.1,'roughnessFactor':.9}}],
       'meshes':[],'buffers':[],'bufferViews':[],'accessors':[],'images':[],'textures':[],'animations':[],
       'extras':{'sourceTask':TASK,'sourceSha256':SOURCE_SHA,'phases':[0,.165,.26,.78,.935,1],
                 'anatomicalAxes':'Y up, Z forward; authored front and hind contacts'}}
    out=bytearray()
    def write(b,target=None):
        out.extend(bytes(-len(out)%4)); q={'buffer':0,'byteOffset':len(out),'byteLength':len(b)}
        if target:q['target']=target
        g['bufferViews'].append(q);out.extend(b);return len(g['bufferViews'])-1
    def attr(a,kind,t,norm=False,limits=False,target=None):
        q={'bufferView':write(a.tobytes(),target),'componentType':kind,'count':len(a),'type':t}
        if norm:q['normalized']=True
        if limits:q.update(min=a.min(0).flatten().tolist(),max=a.max(0).flatten().tolist())
        g['accessors'].append(q);return len(g['accessors'])-1
    f=lambda a,t,**kw:attr(np.ascontiguousarray(a,dtype='<f4'),5126,t,**kw)
    ats={'POSITION':f(p,'VEC3',limits=True,target=34962),'NORMAL':f(n,'VEC3',target=34962),
        'TEXCOORD_0':f(uv,'VEC2',target=34962),'JOINTS_0':attr(joints,5121,'VEC4',target=34962),
        'WEIGHTS_0':attr(weights,5121,'VEC4',norm=True,target=34962)}
    idx=attr(np.ascontiguousarray(tri.flatten(),dtype='<u2'),5123,'SCALAR',limits=True,target=34963)
    g['meshes'].append({'primitives':[{'attributes':ats,'indices':idx,'material':0}]})
    ib=np.tile(np.eye(4),(len(REST),1,1)); ib[:,3,:3]=-REST
    g['skins']=[{'inverseBindMatrices':f(ib,'MAT4'),'joints':list(range(1,len(REST)+1)),'skeleton':1}]
    for i,name in enumerate(NAMES):
        p=PARENTS[i]; children=[j+1 for j,x in enumerate(PARENTS) if x==i]; node={'name':name,'translation':(REST[i]-REST[p] if p>=0 else REST[i]).tolist()}
        if children: node['children']=children
        g['nodes'].append(node)
    # Downsample original UV maps for the small in-game sprites; no texture is regenerated.
    for j,sz,quality,name in [(1,1024,87,'original_albedo'),(0,512,85,'original_normal'),(2,512,78,'original_packed_pbr')]:
        old=Image.open(io.BytesIO(bv(original['images'][j]['bufferView']))).convert('RGB'); old.thumbnail((sz,sz),Image.Resampling.LANCZOS)
        b=io.BytesIO();old.save(b,format='JPEG',quality=quality,subsampling=0 if j==0 else 2,optimize=True)
        g['images'].append({'name':name,'bufferView':write(b.getvalue()),'mimeType':'image/jpeg'});g['textures'].append({'source':len(g['images'])-1})
    frames=np.unique(np.r_[np.linspace(0,1,41),KEY[:,0]]);t=f(frames,'SCALAR',limits=True)
    for style in ['Leap','Scatter']:
        ts,rs=map(np.asarray,zip(*(pose(x,style) for x in frames)))
        # Stabilize equivalent quaternion signs to ensure the short interpolation path.
        for k in range(1,len(rs)):
            for i in range(len(REST)):
                if rs[k,i]@rs[k-1,i]<0:rs[k,i]*=-1
        sampler=[];chan=[]
        for i,path,v in [(0,'translation',ts[:,0]),*[(i,'rotation',rs[:,i]) for i in range(len(REST))]]:
            sampler.append({'input':t,'output':f(v,'VEC3' if path=='translation' else 'VEC4')});chan.append({'sampler':len(sampler)-1,'target':{'node':i+1,'path':path}})
        g['animations'].append({'name':style,'samplers':sampler,'channels':chan})
    out.extend(bytes(-len(out)%4));g['buffers']=[{'byteLength':len(out)}]
    js=json.dumps(g,separators=(',',':')).encode(); js+=b' '*(-len(js)%4)
    result=struct.pack('<5I',0x46546c67,2,28+len(js)+len(out),len(js),0x4e4f534a)+js+struct.pack('<2I',len(out),0x004e4942)+out
    Path(dest).write_bytes(result)
    print(f'{len(joints)} vertices, {len(tri)} triangles, {len(REST)} joints, {len(frames)} bind-verified keys per clip, {len(result)} bytes')


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__);ap.add_argument('original');ap.add_argument('output'); a=ap.parse_args();bake(a.original,a.output)
