const respond=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'private,no-store','x-content-type-options':'nosniff'}})
export default {
 async fetch(request,env){
  const url=new URL(request.url)
  if(url.pathname!=='/api/save'){
   const key=url.pathname==='/'?'/index.html':url.pathname
   if(!Object.hasOwn(assets,key))return new Response('Not found',{status:404})
   if(key.endsWith('.webp'))return new Response(Uint8Array.from(atob(assets[key]),c=>c.charCodeAt(0)),{headers:{'content-type':'image/webp','cache-control':'private,max-age=604800','x-content-type-options':'nosniff'}})
   const type=key.endsWith('.js')?'text/javascript':key.endsWith('.css')?'text/css':'text/html'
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
