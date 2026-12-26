// Explicit, backwards-compatible extension of historical asset/UI regression
// tests. Never ignore other added/changed metadata or files.
import assert from 'node:assert/strict'
export function storyMediaContract245(assets,meta){
 const active=String(assets['/index.html']||'').includes('storyIslands245.js?v=245')
 if(!active)return {active,oldMeta:meta,addedAssets:[],index:assets['/index.html']}
 const media=['/story-world245.webp',...Array.from({length:12},(_,i)=>'/story-chapter245-'+String(i+1).padStart(2,'0')+'.webp')]
 const ui=['/storyIslands245.css','/storyIslands245.js','/storyStageArt245.css','/storyStageArt245.js']
 assert(media.every(k=>Object.hasOwn(meta,k)),'all 13 approved paintings')
 assert(ui.every(k=>Object.hasOwn(assets,k)),'actual 4 new Story UI modules')
 const embedded=media.filter(k=>Object.hasOwn(assets,k));assert([0,13].includes(embedded.length),'seed all or verified none')
 const older=Object.fromEntries(Object.entries(meta).filter(([k])=>!media.includes(k))),index=assets['/index.html'].replace('<link rel="stylesheet" href="storyIslands245.css?v=245"><link rel="stylesheet" href="storyStageArt245.css?v=245">','').replace('<script src="storyIslands245.js?v=245"></script><script src="storyStageArt245.js?v=245"></script>','')
 return {active,oldMeta:older,addedAssets:ui.concat(embedded),index}
}
