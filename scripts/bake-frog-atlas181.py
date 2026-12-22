#!/usr/bin/env python3
"""A small WebP from the actual skinned GLB, for browsers without fast WebGL.
Usage: python scripts/bake-frog-atlas181.py web/frogRig181.glb web/frogAtlas181.webp
No alternate art: rasterizes the exact original triangles, UVs and weighted joints.
Dependencies: numpy, scipy, Pillow. Coordinates match frogRig181.js.
"""
import io, json, math, struct, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.spatial.transform import Rotation

W,H,X,Y,S=216,144,129,107,61
TIMES=[0,.085,.165,.229,.26,.35,.438,.534,.634,.725,.78,.835,.891,.935,.972,1.]

def read(src):
    b=Path(src).read_bytes(); _,_,_,n,_=struct.unpack_from('<5I',b);g=json.loads(b[20:20+n]); c=b[28+n:]
    def view(i):
        v=g['bufferViews'][i]; o=v['byteOffset']; return c[o:o+v['byteLength']]
    def attr(i):
        v=g['accessors'][i]; cols={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[v['type']]
        return np.frombuffer(view(v['bufferView']),{5126:'<f4',5123:'<u2',5121:'u1'}[v['componentType']]).reshape(-1,cols)
    p=g['meshes'][0]['primitives'][0]; a=p['attributes'];p0,norm,uv,j,w=[attr(a[k]) for k in ['POSITION','NORMAL','TEXCOORD_0','JOINTS_0','WEIGHTS_0']]
    mesh=np.c_[p0,np.ones(len(p0))]; w=w/255; ix=attr(p['indices']).reshape(-1,3)
    tex=np.asarray(Image.open(io.BytesIO(view(g['images'][0]['bufferView']))).convert('RGB'))
    skin=g['skins'][0];ib=attr(skin['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1);return g,attr,mesh,norm,uv,j,w,ix,tex,skin,ib

def pose(g,attr,mesh,norm,j,w,skin,ib,group,t):
    trs=np.array([n.get('translation',[0,0,0]) for n in g['nodes']]);q=np.tile([0.,0.,0.,1.],(len(trs),1));clip=g['animations'][group]
    for c in clip['channels']:
        s=clip['samplers'][c['sampler']];x=attr(s['input']).ravel();v=attr(s['output']);interp=np.array([np.interp(t,x,v[:,i]) for i in range(v.shape[1])]);(trs if c['target']['path']=='translation' else q)[c['target']['node']]=interp
    mat=np.tile(np.eye(4),(len(trs),1,1));world=mat.copy();mat[:,:3,:3]=Rotation.from_quat(q).as_matrix();mat[:,:3,3]=trs
    def walk(i,m):
        world[i]=m@mat[i]
        for k in g['nodes'][i].get('children',[]):walk(k,world[i])
    walk(1,np.eye(4)); bones=world[skin['joints']]@ib
    pts=((bones[j]@mesh[:,None,:,None])[:,:,0:3,0]*w[:,:,None]).sum(1); normals=((bones[j][:,:,:3,:3]@norm[:,None,:,None])[:,:,:,0]*w[:,:,None]).sum(1)
    foot=((bones[3]@[.41,-.556,.657,1]+bones[9]@[-.41,-.556,.657,1])*.5)[:3]
    return pts,normals,foot

def frame(pts,norm,foot,uv,ix,tex,yaw,t):
    a,b=math.sin(yaw),math.cos(yaw); c,d=math.sin(.24),math.cos(.24)
    basis=np.array([[b,0,a],[c*a,d,-c*b],[-d*a,c,d*b]])
    anchor=np.array([0.,-.55,.04]);pin=min(1,max(0,(t-.64)/.14))*(1-min(1,max(0,(t-.935)/.065)))
    anchor+=(foot-anchor)*pin; view=(pts-anchor)@basis.T;view[:,0]=X+view[:,0]*S;view[:,1]=Y-view[:,1]*S; normals=norm@basis.T
    out=np.zeros((H,W,4),dtype=np.uint8);dep=np.full((H,W),-np.inf);texH,texW,_=tex.shape
    for tri in ix:
        A,B,C=view[tri];ba=B-A;ca=C-A
        den=ba[0]*ca[1]-ba[1]*ca[0]
        if abs(den)<1.e-7:continue
        lo=np.maximum(np.floor(np.min([A,B,C],axis=0)[:2]).astype(int),0);hi=np.minimum(np.ceil(np.max([A,B,C],axis=0)[:2]).astype(int)+1,[W,H]);x0,y0=lo;x1,y1=hi
        if x1<=x0 or y1<=y0:continue
        yy,xx=np.ogrid[y0:y1,x0:x1];xx=xx+.5-A[0];yy=yy+.5-A[1];u=(xx*ca[1]-yy*ca[0])/den;v=(ba[0]*yy-ba[1]*xx)/den;z=A[2]+ba[2]*u+ca[2]*v
        dt=dep[y0:y1,x0:x1]; ok=(u>=0)&(v>=0)&(u+v<=1)&(z>dt)
        if not ok.any():continue
        ijk=np.stack([1-u[ok]-v[ok],u[ok],v[ok]],axis=1); st=np.clip(ijk@uv[tri],0,.99999); N=ijk@normals[tri]; N/=np.maximum(.000001,np.linalg.norm(N,axis=1)[:,None])
        L=np.array([-.48,.78,.61]);L/=np.linalg.norm(L); lit=np.maximum(0,N@L); rim=(1-np.maximum(0,N[:,2]))**3*np.maximum(0,N@[.47,.50,-.4]);wet=np.maximum(0,N@((L+[0,0,1])/np.linalg.norm(L+[0,0,1])))**12*.62
        rgb=tex[(st[:,1]*texH).astype(int),(st[:,0]*texW).astype(int)]*(.68+.58*lit[:,None])+rim[:,None]*np.array([.13,.22,.12])*255+wet[:,None]*np.array([.18,.23,.16])*255
        dst=out[y0:y1,x0:x1];dst[ok,:3]=np.clip(rgb,0,255);dst[ok,3]=255;dt[ok]=z[ok]
    return Image.fromarray(out,'RGBA')


def make_row(args):
    src,style=args;g,a,mesh,n,uv,j,w,ix,tex,skin,ib=read(src); row=Image.new('RGBA',(W*len(TIMES),H*2))
    for k,t in enumerate(TIMES):
        pts,norm,foot=pose(g,a,mesh,n,j,w,skin,ib,style,t)
        for camera,yaw in enumerate([.90,1.25]):
            image=frame(pts,norm,foot,uv,ix,tex,yaw,t); bounds=image.getchannel('A').getbbox()
            if not bounds or bounds[0]<2 or bounds[1]<2 or bounds[2]>W-2 or bounds[3]>H-2:raise ValueError(f'clipped frog: {style} {camera} {k} {bounds}')
            row.paste(image,(k*W,camera*H))
    return row

def build(src,dst):
    atlas=Image.new('RGBA',(W*len(TIMES),H*4))
    with ProcessPoolExecutor(max_workers=2) as pool:
        for k,row in enumerate(pool.map(make_row,[(src,0),(src,1)])):atlas.paste(row,(0,k*2*H))
    atlas.save(dst,'WEBP',quality=86,method=5);print(atlas.size,Path(dst).stat().st_size)

if __name__=='__main__':build(*sys.argv[1:3])
