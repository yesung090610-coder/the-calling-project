const respond=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'private,no-store','x-content-type-options':'nosniff'}})
// Byte ranges let media clients (notably Safari) seek and check media
// metadata without downloading the complete recording on their initial probe.
function bgmMedia(request,base64){
 const size=base64.length/4*3-(base64.endsWith('==')?2:base64.endsWith('=')?1:0)
 const headers=new Headers({'content-type':'audio/mpeg','accept-ranges':'bytes','cache-control':'private,max-age=604800','x-content-type-options':'nosniff'})
 if(request.method!=='GET'&&request.method!=='HEAD'){headers.set('allow','GET, HEAD');return new Response(null,{status:405,headers})}
 let first=0,last=size-1,status=200
 const range=request.headers.get('range')
 if(range&&request.method==='GET'){
  const match=/^bytes=(\d*)-(\d*)$/i.exec(range)
  if(match&&(match[1]||match[2])){
   if(match[1]){
    first=Number(match[1]);if(match[2])last=Math.min(last,Number(match[2]))
   }else first=Math.max(0,size-Number(match[2]))
   if(first>last||first>=size){headers.set('content-range','bytes */'+size);return new Response(null,{status:416,headers})}
   status=206;headers.set('content-range','bytes '+first+'-'+last+'/'+size)
  }
 }
 headers.set('content-length',String(last-first+1))
 if(request.method==='HEAD')return new Response(null,{status,headers})
 const startQuartet=Math.floor(first/3)
 const chars=atob(base64.slice(4*startQuartet,4*Math.ceil((last+1)/3)))
 const offset=first-3*startQuartet,body=new Uint8Array(last-first+1)
 for(let i=0;i<body.length;i++)body[i]=chars.charCodeAt(offset+i)
 return new Response(body,{status,headers})
}
export default {
 async fetch(request,env){
  const url=new URL(request.url)
  if(url.pathname!=='/api/save'){
   const key=url.pathname==='/'?'/index.html':url.pathname
   if(!Object.hasOwn(assets,key))return new Response('Not found',{status:404})
   if(key==='/grace-in-the-ruins100.mp3'||key==='/where-the-giants-fall101.mp3'||key==='/the-calling-theme102.mp3'||key==='/the-valley-and-the-way104.mp3')return bgmMedia(request,assets[key])
   if(key==='/rockA186.glb'||key==='/rockB186.glb'||key==='/tree185.glb'||key==='/mosesCast143.glb'||key==='/frogRig181.glb'){
    if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{allow:'GET, HEAD'}})
    const b64=assets[key],size=b64.length/4*3-(b64.endsWith('==')?2:b64.endsWith('=')?1:0)
    const headers={'content-type':'model/gltf-binary','content-length':String(size),'cache-control':'private,max-age=604800','x-content-type-options':'nosniff'}
    if(request.method==='HEAD')return new Response(null,{headers})
    const bin=atob(b64),bytes=new Uint8Array(size);for(let i=0;i<size;i++)bytes[i]=bin.charCodeAt(i)
    return new Response(bytes,{headers})
   }
   if(key==='/eden-stage-map182.jpg'){
    if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{allow:'GET, HEAD'}})
    const b64=assets[key],size=b64.length/4*3-(b64.endsWith('==')?2:b64.endsWith('=')?1:0)
    const headers={'content-type':'image/jpeg','content-length':String(size),'cache-control':'private,max-age=604800','x-content-type-options':'nosniff'}
    return request.method==='HEAD'?new Response(null,{headers}):new Response(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)),{headers})
   }
   if(key.endsWith('.webp')||key.endsWith('.png'))return new Response(Uint8Array.from(atob(assets[key]),c=>c.charCodeAt(0)),{headers:{'content-type':key.endsWith('.png')?'image/png':'image/webp','cache-control':'private,max-age=604800','x-content-type-options':'nosniff'}})
   const type=key.endsWith('.js')?'text/javascript':key.endsWith('.css')?'text/css':key.endsWith('.svg')?'image/svg+xml':'text/html'
   return new Response(assets[key],{headers:{'content-type':type+'; charset=utf-8','cache-control':key==='/index.html'?'private,no-store':'private,no-cache','x-content-type-options':'nosniff'}})
  }
  const owner=request.headers.get('oai-authenticated-user-id')
  if(!owner)return respond({error:'signin'},401)
  if(request.method==='GET'){
   const row=await env.DB.prepare('SELECT rev,saved_ms,payload FROM calling_saves WHERE owner=?').bind(owner).first()
   return respond({owner,rev:row?.rev||0,at:row?.saved_ms||0,payload:row?.payload||null})
  }
  if(request.method!=='POST')return respond({},405)
  if(request.headers.get('origin')!==url.origin||!request.headers.get('content-type')?.startsWith('application/json'))return respond({},403)
  if(Number(request.headers.get('content-length'))>1900000)return respond({},413)
  let body
  try{body=await request.json()}catch{return respond({},400)}
  const {rev,payload}=body||{}
  if(body?.owner!==owner)return respond({},403)
  if(!Number.isSafeInteger(rev)||rev<0||typeof payload!=='string')return respond({},400)
  if(new TextEncoder().encode(payload).length>1500000)return respond({},413)
  try{
   const pack=JSON.parse(payload)
   if(!pack.game?.days||!pack.clock?.days||pack.format!=='calling-lab-1')return respond({},400)
  }catch{return respond({},400)}
  const at=Date.now()
  const result=rev===0
   ?await env.DB.prepare('INSERT INTO calling_saves(owner,rev,payload,saved_ms) VALUES(?,1,?,?) ON CONFLICT(owner) DO NOTHING').bind(owner,payload,at).run()
   :await env.DB.prepare('UPDATE calling_saves SET previous=payload,payload=?,saved_ms=?,rev=rev+1 WHERE owner=? AND rev=?').bind(payload,at,owner,rev).run()
  return result.meta.changes===1?respond({rev:rev+1,at}):respond({error:'conflict'},409)
 }
}
