// Browser-only presentation bridge, intentionally not part of the battle worker.
function mountSummonFilm261(host,list,options){
 import('./companionViewer230.js?v=261').then(mod=>{
  if(!options.signal.aborted&&host.isConnected)return mod.mountSummon261(host,list,options)
 }).catch(()=>{if(!options.signal.aborted)options.failed()})
}
// The same actual renderer, no economy function and no simulated grants.
function previewSR261(){
 const ids=allies.map((_,i)=>i).filter(i=>tier26(i)===1).slice(0,10);
 const list=ids.map(i=>({title:'SR · '+allies[i][0],i,rank:1,art:cardArt24(i),tone:tints26[1],note:'동료 예시'}));
 return summonScene129(byId('moment'),list,false,true);
}
