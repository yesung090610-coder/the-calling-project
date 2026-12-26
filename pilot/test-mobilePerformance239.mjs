// Actual original teamScene215/team212 renderer path, controlled synthetic
// canonical Story account fixture and real source GLB geometry. The scene
// renderer is a CPU inspection sink, not an actual GPU/FPS test.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const measured={draw:[],update:[],sink:[],begin:[],vert:0,phase:{},events:0,domWrites:0,domReads:0},simHash=createHash('sha256'),visualHash=createHash('sha256'),layout={offscreen:0,visualPairFrames:0,visualPairMaxArea:0,touchPairFrames:0,touchPairMaxArea:0,touchVisualFrames:0,touchVisualMaxArea:0,footerFrames:0,footerMaxArea:0,bannerFrames:0,bannerMaxArea:0,witnesses:{}}
function rect(x,y,w,h){return {x1:x-w/2,x2:x+w/2,y1:y-h,y2:y}}
const overlap=(a,b)=>Math.max(0,Math.min(a.x2,b.x2)-Math.max(a.x1,b.x1))*Math.max(0,Math.min(a.y2,b.y2)-Math.max(a.y1,b.y1))
function remember(k,value,witness){layout[k+'Frames']++;if(value>layout[k+'MaxArea']){layout[k+'MaxArea']=value;layout.witnesses[k]=witness}}
let firstTouchWitness=null,sameTouchState=null

import * as T from 'three'
import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';import {writeFileSync} from 'node:fs'
const core=resolve(process.env.MOBILE_SOURCE229||'.'),mod=p=>import(pathToFileURL(resolve(core,'pilot',p)).href)
const [{E,bar},{load},{mountTeamScene215},{monster},{combatFloor207:hill},{parsePlant223,attach223},{installBossModel224,OFFICIAL_BOSS_SLOT236},{createSerpentPack224},{STORY_WORLD_SLOTS236}]=await Promise.all(['hudFixture213.mjs','fixture212.mjs','teamScene215.js','botany.js','terrainB217.js','fixturePlants223.mjs','bossScene224.js','serpentMotion224.js','authority234.js'].map(mod))
const {officialFixture234}=process.env.AUDIT_SEED238||process.env.AUDIT_GEAR238?await import('./officialFixture238audit.mjs'):await mod('officialFixture234.mjs')
const domRect=e=>{
 const h=globalThis.innerHeight||844,w=globalThis.innerWidth||390,id=e.id||'',cls=e.className||'',short=w>=600&&h<470
 if(id==='status'){const y=short?h-59:h-(w===320?133.16:130),bottom=short?h-9:h-78,right=short?331:w-9;return{top:y,bottom,left:9,right,width:right-9,height:bottom-y}}
 if(id==='skills'){const left=short?w-77:9,right=w-9,top=short?98:h-74,bottom=short?316:h-9;return{top,bottom,left,right,width:right-left,height:bottom-top}}
 if(id==='edenFinaleBanner238'){const width=Math.min(270,w*.82),left=(w-width)/2,top=Math.min(195,Math.max(112,h*.24)),height=short?64:54;return {left,right:left+width,top,bottom:top+height,width,height}}

 if(id==='turnQueue219')return{top:short?9:57,bottom:short?49:80,left:9,right:w-9}
 if(cls.includes('plate207')||id==='playback216'||e.tag==='summary')return{top:9,bottom:53,left:9,right:w-9}
 return{top:0,bottom:0,left:0,right:0}
}
E.prototype.getBoundingClientRect=function(){measured.domReads++;return domRect(this)}
if(process.env.DOM_COUNT239==='1'){
 for(const k of ['hidden','disabled','textContent','title']){const mem=new WeakMap();Object.defineProperty(E.prototype,k,{get(){return mem.get(this)},set(v){measured.domWrites++;mem.set(this,v)},configurable:true})}
 const set=E.prototype.setAttribute;E.prototype.setAttribute=function(k,v){measured.domWrites++;return set.call(this,k,v)}
}
if(process.env.COUNT_VERT239==='1'){const vertex=T.SkinnedMesh.prototype.getVertexPosition;T.SkinnedMesh.prototype.getVertexPosition=function(...args){measured.vert++;return vertex.apply(this,args)}}
const events=o=>{const links={};return Object.assign(o,{addEventListener(k,f){(links[k]??=new Set()).add(f)},removeEventListener(k,f){links[k]?.delete(f)},emit(k,e){for(const f of [...(links[k]??[])])f(e)}})}
E.prototype.insertBefore=function(e,r){const i=this.kids.indexOf(r);this.kids.splice(i<0?this.kids.length:i,0,e);e.owner=this}
E.prototype.prepend=function(...x){this.kids.unshift(...x);x.forEach(c=>c.owner=this)}
E.prototype.append=function(...x){this.kids.push(...x);x.forEach(c=>c.owner=this)}
E.prototype.remove=function(){if(this.owner)this.owner.kids.splice(this.owner.kids.indexOf(this),1)}
const find=(o,id)=>{if(o.id===id)return o;for(const c of o.kids){const x=find(c,id);if(x)return x}return null}
const HERO=[13,26,5,4,28],FULL=[26,4,13,5,28],root=process.env.MOBILE_SOURCE229||'.'
const {labelSize215}=await mod('teamView215.js')
const [w='390',sp='2',n='1',mode='auto',heroArg='',skillArg='']=process.argv.slice(2),width=Number(w),speed=Number(sp),stage=Number(n),boss=stage===10,heroId=heroArg?Number(heroArg):null,skill=skillArg?Number(skillArg):null,height=({320:568,360:800,390:844,667:375,1146:760,1291:894})[width]
const line235=process.env.LINE235?JSON.parse(process.env.LINE235):null,roster=line235?line235.filter(n=>n!==null):mode==='solo'?[heroId]:FULL
const official=officialFixture234(root,stage,roster,{line:line235,seed:Number(process.env.AUDIT_SEED238||1),gear:process.env.AUDIT_GEAR238==='1',level:Number(process.env.ABILITY_LEVEL237|| (mode==='auto'?Math.max(12,stage+6):mode==='solo'?15:10))});const init=official.send('init');assert(init.ok)
const formationMap235=[1,3,0,2,4],expected=init.state.units.map(u=>{const [x,z]=STORY_WORLD_SLOTS236[formationMap235[u.slot]];return [HERO.indexOf(u.id),new T.Vector3(x,hill(x,z),z)]})
let homeChecks=0,minClearance=Infinity,firstCheck=true
function checkHomes235(){if(!process.env.FORMATION_QA235)return
 const roots=[];for(const [j,home]of expected){const a=g.allies[j];if(g.state.action?.actor===j)continue;const d=a.root.position.distanceTo(home)
  assert(d<1e-7,`formation drift ${a.name}: stage ${stage} ${g.state.phase}/${g.state.round} actual ${a.root.position.toArray()} expected ${home.toArray()}`);homeChecks++
  if(a.hp)roots.push(a.root.position)
 }
 for(let j=0;j<roots.length;j++)for(let k=j+1;k<roots.length;k++){const d=roots[j].distanceTo(roots[k]);minClearance=Math.min(minClearance,d);assert(d>1.1,'stationary characters collapsed')}
 if(firstCheck){assert.equal(new Set(g.allies.map(a=>a.root.position.toArray().join('/'))).size,5);firstCheck=false}
}

let last=init.state,turns=0,commits=[],calls=[],stamps=new Set(),bridgeCalls=[]
const authority={...official.wire,send(type,payload){const r=official.wire.send(type,payload);assert(r.ok,type+': '+JSON.stringify(r));bridgeCalls.push({type,ok:r.ok,turn:r.state?.turn});if(type==='cast'){assert.equal(r.state.turn,last.turn+1);commits.push({stage:r.state.stage,turn:r.state.turn,command:payload,visualTarget:g.state.action?.enemy?.storyId234??null,logical:r.event.logical,event:r.event,state:r.state});last=r.state}else if(type==='aim')last=r.state;return r}}
globalThis.edenAuthority234=authority;globalThis.edenBoot232=official.boot
const roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const e=find(body,q.slice(1));if(e)return e}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
const pc=get('#partyCards211'),dock=get('#skills');get('#modeActions210').append(get('#arenaMenu'))
for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
const res=get('#veil .result207');res.append(new E('small'),get('#again'))
const allBars=[];globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={search:'?team=5&enemies=6&roster=221&stage=1-'+stage};globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)});globalThis.window=events({})
const jobs=new Map();let jid=0,wall=100,callbacks=0,renders=0
globalThis.requestAnimationFrame=fn=>{jobs.set(++jid,fn);assert.equal(jobs.size,1);return jid};globalThis.cancelAnimationFrame=id=>jobs.delete(id)
const tick=()=>{wall+=process.env.FORMATION_QA235==='fast'?1000/15:1000/60;const e=jobs.entries().next().value;if(e){jobs.delete(e[0]);callbacks++;const before=performance.now();e[1](wall);measured.draw.push(performance.now()-before)}}
const ensure=(fn,limit=2000)=>{for(let i=0;i<limit&&!fn();i++)tick();assert(fn(),'transition '+g.state.phase+' wave '+g.state.wave+' '+JSON.stringify(g.state.story234))}
let monitor=null,hitFrame=null,activeEffectFrames=0,framed=0;const effects=new Map(),cues=[];const scene=new T.Scene();scene.background=new T.Color(0xc0dfeb);scene.fog=new T.Fog(0xb6c6ac,9,38);const sun=new T.DirectionalLight(0xffe7bf,2.06),hemi=new T.HemisphereLight(0xfff7e6,0x93a48a,1.34);scene.add(sun,hemi);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.bar=bar();return f}),models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'].map(n=>load(n+'.glb')))
const plants=await attach223(foes),pack=boss?await createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}):null,visual=boss?installBossModel224(foes,pack,hill,OFFICIAL_BOSS_SLOT236):null
const camera=new T.PerspectiveCamera(36,width/height,.1,90),qaCanvas={width,height,setPointerCapture(){},getBoundingClientRect(){return {left:0,top:0,width:innerWidth,height:innerHeight}}};function rotate239(w,h){globalThis.innerWidth=w;globalThis.innerHeight=h;qaCanvas.width=w;qaCanvas.height=h;camera.aspect=w/h;camera.updateProjectionMatrix();window.emit('resize',{})}
const g=mountTeamScene215({authority234:authority,battleSearch222:location.search,bossVisual224:visual,scene,hero,foes,models,hill,camera,canvas:qaCanvas,renderer:{render(){const start=performance.now();scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);measured.sink.push(performance.now()-start);renders++;
 const auditStart=performance.now();const st=g.state;simHash.update(JSON.stringify([st.wave,st.phase,st.round,st.active,st.target,st.clock,st.action?.kind,st.action?.hit,st.counter?.index,st.counter?.hit,st.boss224?.phase,st.story234?.status,[...g.allies,...g.foes].map(u=>[u.hp,u.cooldown,u.venom,u.toxin218,u.tempted238??false,u.root.position.toArray().map(x=>+x.toFixed(6))])]));
 visualHash.update(JSON.stringify([camera.position.toArray(),camera.quaternion.toArray(),camera.fov,...[...g.allies,...g.foes].map(u=>[u.bar.hidden,u.barX229,u.barY229]),sun.intensity]));
 // Actual native label solver outputs, combined with measured original CSS panel
 // rectangles. Synthetic viewport fixtures have no actual safe-area/DPR.
 const rects=[],touches=[],areas=[],screenW=innerWidth,screenH=innerHeight;
 const short=screenW>=600&&screenH<470,footer=short?{x1:9,x2:331,y1:screenH-59,y2:screenH-9}:{x1:9,x2:screenW-9,y1:screenH-(screenW===320?133:130),y2:screenH-9}
 const rail=short?{x1:screenW-77,x2:screenW-9,y1:screenH*.18,y2:screenH*.89}:null
 const bannerEl=get('#edenFinaleBanner238'),banner=(!bannerEl.hidden&&bannerEl.owner)?{x1:(screenW-Math.min(270,screenW*.82))/2,x2:(screenW+Math.min(270,screenW*.82))/2,y1:Math.min(195,Math.max(112,screenH*.24)),y2:Math.min(195,Math.max(112,screenH*.24))+(short?64:54)}:null
 for(const [i,u] of [...g.allies,...g.foes].entries()){
  if(u.bar.hidden||!Number.isFinite(u.barX229)||!Number.isFinite(u.barY229))continue
  const sz=labelSize215(i,screenW,screenH),badge=i<5?(u.hp&&(u.toxin218||u.tempted238)):u.venom,hh=sz.height+(badge?13:0),r=rect(u.barX229,u.barY229,sz.width,hh);
  const entry={i,name:u.name,rect:r,hp:u.hp,phase:st.phase,actor:st.active,round:st.round,stage,wave:st.wave,clock:st.clock}
  rects.push(entry);
  if(r.x1<0||r.x2>screenW||r.y1<0||r.y2>screenH)layout.offscreen++;
  const q1=overlap(r,footer),q2=rail?overlap(r,rail):0;
  if(q1||q2)areas.push({type:'footer',area:Math.max(q1,q2),entry});
  if(banner){const ov=overlap(r,banner);if(ov)areas.push({type:'banner',area:ov,entry,banner})}
  if(i>=5&&st.phase==='ready'&&!u.bar.disabled&&u.hp){const tr=rect(u.barX229,u.barY229+(44-sz.height)/2,sz.width,44);touches.push({...entry,rect:tr})}
 }
 if(!sameTouchState&&stage===1&&st.wave===1&&st.round===4&&st.phase==='ready'&&st.active===2)sameTouchState={rects,touches,clock:st.clock};
 for(let a=0;a<rects.length;a++)for(let b=a+1;b<rects.length;b++){const n=overlap(rects[a].rect,rects[b].rect);if(n>1e-7)areas.push({type:'visualPair',area:n,a:rects[a],b:rects[b]})}
 for(let a=0;a<touches.length;a++)for(let b=a+1;b<touches.length;b++){const n=overlap(touches[a].rect,touches[b].rect);if(n>1e-7){areas.push({type:'touchPair',area:n,a:touches[a],b:touches[b]});if(!firstTouchWitness||n>firstTouchWitness.area)firstTouchWitness={area:n,a:touches[a],b:touches[b],rects:rects.map(x=>({...x})),touches:touches.map(x=>({...x}))}}}
 for(const touch of touches)for(const vis of rects){if(touch.i===vis.i)continue;const n=overlap(touch.rect,vis.rect);if(n>1e-7)areas.push({type:'touchVisual',area:n,a:touch,b:vis})}
 for(const k of ['visualPair','touchPair','touchVisual','footer','banner']){const a=areas.filter(x=>x.type===k).sort((a,b)=>b.area-a.area)[0];if(a)remember(k,a.area,a)}
 measured.qaMs=(measured.qaMs??0)+(performance.now()-auditStart);

 if(monitor&&g.state.action===monitor){
  framed++;const at=g.state.clock-monitor.t
  if(monitor.hit&&hitFrame===null)hitFrame=at
  scene.traverseVisible(o=>{if(!o.name||!/wind|sea|hail|snake|gate|pillar|Jericho|Gibeon|sun|ward|almond|blossom|impact|David|blessing|shot|goliath|priest/i.test(o.name))return
   const geom=o.geometry,c=o.count??geom?.drawRange?.count??(geom?.attributes?.position?.count??0),n=Number.isFinite(c)?c:0,key=o.name,k=effects.get(key)||{first:at,last:at,maxCount:0,frames:0};k.frames++;k.last=at;k.maxCount=Math.max(k.maxCount,n);effects.set(key,k)
  })
 }
checkHomes235();assert(camera.matrixWorld.elements.every(Number.isFinite));
 const canonical=g.state.story234,bs=g.state.boss224;
 if(canonical&&canonical!==prevState238){prevState238=canonical;const panel=get('#bossPanel224');const badges=g.allies.map((u,i)=>({id:HERO[i],toxin:u.toxin218,tempted:!!u.storyTempted238||!!u.tempted238||!!u.tempted234,aria:u.bar.getAttribute?.('aria-label')??'',classes:u.bar.className??''}));
 visual238.push({turn:canonical.turn,wave:canonical.wave,phase:canonical.boss?.phase,gauge:canonical.boss?.gauge,pattern:canonical.boss?.pattern,tempted:canonical.units.filter(u=>u.tempted).map(u=>u.id),poison:canonical.units.map(u=>[u.id,u.poison]),badges,plan:bs?.plan?.id,panelIntent:panel.querySelector('.bossIntent224')?.textContent,sun:sun.intensity,fog:scene.fog.color.getHex(),ambient:scene.background.getHex(),hemi:hemi.intensity})}
 if(g.state.counter?.boss224){bossKinds238.add(g.state.counter.boss224.id)}
 if(false&&canonical?.boss&&frames238.length<6000)frames238.push({turn:canonical.turn,phase:g.state.phase,canonicalPhase:canonical.boss.phase,plan:g.state.counter?.boss224?.id??bs?.plan?.id,sun:sun.intensity,fog:scene.fog.color.getHex(),background:scene.background.getHex(),hemi:hemi.intensity,phaseBanner:!!g.state.edenPhase238,dawn:!!g.state.edenDawn238});
 if(g.state.phase==='ready'&&g.state.story234!==prior){prior=g.state.story234;scene.updateMatrixWorld(true);const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));for(const u of [...g.allies,...g.foes].filter(u=>u.hp>0)){let visible=false;u.root.traverseVisible(o=>{if(o.isMesh&&o.geometry?.attributes?.position&&frustum.intersectsObject(o))visible=true});assert(visible,'canonical actor outside original lens: '+u.name)}stamps.add(g.state.wave);validate()} }},breeze:{},pollen:new T.Group(),sun,sunStrength:2.06,ring:new T.Object3D(),reduceMotion:false}),s=g.state
for(const [id,c] of [[1,g.samson],[2,g.david],[3,g.joshua],[4,g.aaron]])if(c?.begin){const raw=c.begin;c.begin=function(...args){const t=performance.now(),v0=measured.vert,r=raw.apply(this,args);measured.begin.push({actor:id,kind:args[0],ms:performance.now()-t,wave:s.wave,round:s.round,route:r?.path237?.method??null,vertexCalls:measured.vert-v0});return r}}
 const advance=g.update;g.update=function(...args){const t=performance.now();try{return advance.apply(this,args)}finally{measured.update.push(performance.now()-t)}}
let prior=null;const frames238=[],bossKinds238=new Set();let prevState238=null;const visual238=[]
allBars.push(...g.allies.map(x=>x.bar),...foes.map(x=>x.bar))
g.samson.sound.playLocal220=(key,...args)=>{calls.push(key);cues.push({api:'local',key,t:s.clock,speed:typeof args[1]==='number'?args[1]:null});return true}
g.samson.sound.play=key=>{cues.push({api:'play',key,t:s.clock});return true}
g.samson.sound.gestureCue=key=>{cues.push({api:'gesture',key,t:s.clock});return true}

let testedBossHud236=false
function validate(){
 const raw=s.story234;assert.equal(raw.wave,s.wave)
 for(const [j,a]of g.allies.entries()){const u=raw.units.find(u=>u.id===HERO[j]);assert.equal(a.hp,u?.hp??0);assert.equal(a.root.visible,!!u&&(!!a.hp||s.clock-a.hit<.76),'preserve authored 0.76s knockout fade');if(!u)assert(a.storyAbsent234);if(u)assert.equal(a.name,u.name)}
 for(const f of g.foes){const u=raw.foes.find(u=>u.id===f.storyId234);assert(u);assert.equal(f.hp,u.hp);assert.equal(f.max,u.max)
  if(u.id===0){assert(f.boss224);assert.equal(f.getPlantRig223()?.group?.name,'serpentBoss224');assert.equal(g.foes.indexOf(f),OFFICIAL_BOSS_SLOT236)}
  else{assert(!f.boss224);assert.equal(f.root.userData.plantRole223,u.kind,'canonical plant source role mismatch');assert.equal(f.row,u.row)}
 }
 if(raw.boss){assert.equal(g.foes.filter(f=>f.boss224).length,1);assert.equal(raw.foes.length,6);assert.equal(s.boss224.phase,raw.boss.phase)
  const boss=g.foes[OFFICIAL_BOSS_SLOT236],panel=get('#bossPanel224')
  assert.equal(panel.hidden,false);assert.equal(panel.querySelector('.bossHp224').textContent,boss.hp+' / '+boss.max,'boss HUD uses actual serpent')
  if(process.env.QA_BOSS_HUD236&&!testedBossHud236&&s.phase==='ready'&&!panel.disabled){testedBossHud236=true;panel.onclick();assert.equal(s.target,OFFICIAL_BOSS_SLOT236);assert.equal(s.story234.aim,0)}
 }
}
if(speed===2)get('#speed216').onclick()
assert.equal(g.playback216.state().speed,speed)
tick();validate()
if(process.env.POINTER_QA239==='1'){
 assert.equal(s.phase,'ready')
 const event=(id,x,y,primary=true)=>({pointerId:id,clientX:x,clientY:y,isPrimary:primary,button:0}),originalAim=s.target,cameraPose=()=>[...camera.position.toArray(),...camera.quaternion.toArray()]
 qaCanvas.onpointerdown(event(11,innerWidth*.5,innerHeight*.5));qaCanvas.onpointermove(event(11,innerWidth*.35,innerHeight*.5));tick()
 const first=cameraPose()
 qaCanvas.onpointerdown(event(12,40,40,false));qaCanvas.onpointermove(event(12,140,200,false));qaCanvas.onpointerup(event(12,140,200,false));qaCanvas.onpointercancel(event(12,140,200,false));tick()
 assert.deepEqual(cameraPose(),first,'secondary pointer changed primary angle')
 qaCanvas.onpointermove(event(11,innerWidth*.29,innerHeight*.5));tick();assert.notDeepEqual(cameraPose(),first,'secondary pointer cleared primary')
 qaCanvas.onlostpointercapture(event(11,0,0));const lost=cameraPose();qaCanvas.onpointermove(event(11,10,10));qaCanvas.onpointerup(event(11,10,10));tick();assert.deepEqual(cameraPose(),lost);assert.equal(s.target,originalAim)
 get('#camera').onclick();get('#camera').onclick();tick()
 // Pick an actual visible legal foe via a real mesh ray after giving canvas
 // a nonzero local rect offset. No fake target index is injected.
 const left=7,top=11;qaCanvas.getBoundingClientRect=()=>({left,top,width:innerWidth,height:innerHeight});scene.updateMatrixWorld(true)
 let candidate=null
 for(const [i,f]of g.foes.entries()){if(i===s.target||!g.targetable(i))continue
  const pt=f.plantImpact223(new T.Vector3()).project(camera),ray=new T.Raycaster();ray.setFromCamera({x:pt.x,y:pt.y},camera)
  const hits=g.foes.map((u,j)=>({j,d:u.hp?ray.intersectObject(u.root,true)[0]?.distance:undefined})).filter(v=>v.d!==undefined).sort((a,b)=>a.d-b.d)
  if(hits[0]?.j===i){candidate={i,x:left+(pt.x+1)*innerWidth/2,y:top+(1-pt.y)*innerHeight/2};break}
 }
 assert(candidate,'no selectable mesh tap witness')
 qaCanvas.onpointerdown(event(21,candidate.x,candidate.y));qaCanvas.onpointerup(event(21,candidate.x,candidate.y));assert.equal(s.target,candidate.i,'actual canvas rect tap failed')
 measured.pointer239={secondaryIgnored:true,primaryKept:true,lostCaptureCleared:true,actualTap:candidate.i}
}
if(mode==='auto'||mode==='basic'){
 if(mode==='auto'){get('#auto216').onclick();
 if(process.env.FREEZE_QA239==='1'){
  ensure(()=>s.phase==='cast');for(let i=0;i<8;i++)tick()
  const c0=s.clock,r0=renders,b0=callbacks
  get('#pause216').onclick();for(let i=0;i<720;i++)tick();assert.equal(s.clock,c0);assert.equal(renders,r0);assert.equal(callbacks,b0);assert.equal(jobs.size,0)
  document.hidden=true;document.emit('visibilitychange');get('#pause216').onclick();for(let i=0;i<720;i++)tick();assert.equal(s.clock,c0);assert.equal(renders,r0);assert.equal(callbacks,b0);assert.equal(jobs.size,0)
  document.hidden=false;document.emit('visibilitychange');tick();assert.equal(s.clock,c0);tick();assert(s.clock>c0)
  const c1=s.clock,b1=callbacks;window.emit('pagehide',{persisted:true});for(let i=0;i<720;i++)tick();assert.equal(s.clock,c1);assert.equal(callbacks,b1);window.emit('pageshow',{persisted:true});tick();assert.equal(s.clock,c1);tick();assert(s.clock>c1)
  measured.freeze={pause:0,hidden:0,bfcache:0,onePending:jobs.size<=1}
  if(process.env.RESIZE_QA239==='1'){
   const origW=innerWidth,origH=innerHeight,altW=origW===667?390:667,altH=origW===667?844:375,clock=s.clock,updateCount=measured.update.length,calls0=bridgeCalls.length;
   const chk=(n0,r0,tag)=>{assert.equal(jobs.size,1,tag+' must schedule exactly one visible repaint');tick();assert.equal(callbacks,n0+1,tag+' callbacks');assert.equal(renders,r0+1,tag+' actual scene render');assert.equal(s.clock,clock,tag+' time unchanged');assert.equal(measured.update.length,updateCount,tag+' game update forbidden');assert.equal(bridgeCalls.length,calls0,tag+' canonical call forbidden');for(let i=0;i<120;i++)tick();assert.equal(jobs.size,0);assert.equal(renders,r0+1)};
   get('#pause216').onclick();let n=callbacks,r=renders;
   for(let i=0;i<12;i++)rotate239(altW,altH);chk(n,r,'paused rotation');
   n=callbacks;r=renders;document.hidden=true;document.emit('visibilitychange');for(let i=0;i<12;i++)rotate239(origW,origH);for(let i=0;i<120;i++)tick();assert.equal(callbacks,n,'hidden rotation must not render');
   document.hidden=false;document.emit('visibilitychange');chk(n,r,'paused hidden→visible rotation');
   get('#pause216').onclick();tick();assert.equal(s.clock,clock);tick();assert(s.clock>clock);measured.freeze.pausedRotate=1;measured.freeze.hiddenRotate=1;
  }

 }
 ensure(()=>s.phase==='won'||s.phase==='lost',25000)}
 else{let n=0;while(s.phase==='ready'&&n++<180){assert(g.playback216.manualCast(0),'manual basic rejected');ensure(()=>s.phase==='ready'||s.phase==='won'||s.phase==='lost',2000)}assert(['won','lost'].includes(s.phase))}

 assert(['won','lost'].includes(s.phase));assert.equal(s.story234.status,s.phase);if(s.phase==='won')assert.equal(s.wave,3)
 if(process.env.RACE_RESIZE239==='1'){
  // Force a viewport resize on each of the final few native terminal ticks;
  // one lands on the exact frame that parks the pump before drawing. This
  // tests a buffer-clear race, not the ordinary already-parked resize case.
  let count=0
  while(get('#veil').hidden&&count++<160){
   if(s.clock-s.terminalAt>=.99)rotate239(innerWidth===667?390:667,innerWidth===667?844:375)
   tick()
  }
  assert.equal(get('#veil').hidden,false);assert(count<160);assert.equal(jobs.size,1,'terminal park race must restore cleared buffer once')
  const clock=s.clock,updates=measured.update.length,authorityCalls=bridgeCalls.length,prev=renders,writes=official.ctxWrites.length
  tick();assert.equal(renders,prev+1);assert.equal(s.clock,clock);assert.equal(measured.update.length,updates);assert.equal(bridgeCalls.length,authorityCalls);assert.equal(official.ctxWrites.length,writes);assert.equal(jobs.size,0)
  measured.freeze={...(measured.freeze??{}),terminalRace:1}
 }
 while(jobs.size)tick();assert.equal(get('#veil').hidden,false);assert(official.ctxWrites.length>=(s.phase==='won'?1:0))
 if(process.env.RESIZE_QA239==='1'){const clock=s.clock,n=callbacks,r=renders,u=measured.update.length,c=bridgeCalls.length;
  for(let i=0;i<10;i++)rotate239(innerWidth===667?390:667,innerWidth===667?844:375);
  assert.equal(jobs.size,1,'parked result redraw');tick();assert.equal(callbacks,n+1);assert.equal(renders,r+1);assert.equal(s.clock,clock);assert.equal(measured.update.length,u);assert.equal(bridgeCalls.length,c);for(let i=0;i<120;i++)tick();assert.equal(jobs.size,0);measured.freeze.terminalRotate=1;
 }

 validate();if(process.env.RESIZE_QA239==='1'||process.env.RACE_RESIZE239==='1')for(const k of ['offscreen','visualPairFrames','touchPairFrames','touchVisualFrames','footerFrames','bannerFrames'])assert.equal(layout[k],0,'real rotated audit '+k);if(s.phase==='won')assert.equal(stamps.size,3);if(process.env.QA_BOSS_HUD236&&boss)assert(testedBossHud236,'boss panel authorized click never tested')
 const stat=a=>{const x=a.slice().sort((a,b)=>a-b),q=p=>x[Math.floor((x.length-1)*p)]??0;return {n:x.length,median:q(.5),p95:q(.95),p99:q(.99),max:x.at(-1)??0,total:x.reduce((a,b)=>a+b,0)}}
 const qBegin=measured.begin.filter(r=>r.actor===1&&r.kind===0).map(r=>r.ms)
 const perf239={pointer239:measured.pointer239??null,frameWithAuditMs:stat(measured.draw),gameUpdateMs:stat(measured.update),matrixSinkMs:stat(measured.sink),samsonJawBeginMs:stat(qBegin),beginRecords:measured.begin,qaMs:measured.qaMs??0,domWrites:measured.domWrites,domReads:measured.domReads,vert:measured.vert,freeze:measured.freeze??null,simHash:simHash.digest('hex'),visualHash:visualHash.digest('hex'),layout,firstTouchWitness,sameTouchState}
 if(process.env.MOUNT_OUT238)writeFileSync(process.env.MOUNT_OUT238,JSON.stringify({perf239,width,speed,stage,mode,level:Number(process.env.ABILITY_LEVEL237),initial:init.state,commits,terminal:s.story234,wallet:official.wallet(),saves:official.ctxWrites.length,inspect:official.inspect?.(),result:get('#resultStory234').textContent,bridgeCalls,bossKinds:[...bossKinds238],visual:visual238,frames:frames238,finalLight:{sun:sun.intensity,fog:scene.fog.color.getHex(),ambient:scene.background.getHex(),hemi:hemi.intensity}}))
 console.log(JSON.stringify({width,speed,stage,mode,line:line235??roster,homeChecks,minClearance:Number.isFinite(minClearance)?+minClearance.toFixed(6):null,perf239:{gameUpdateMs:perf239.gameUpdateMs,samsonJawBeginMs:perf239.samsonJawBeginMs,layout:perf239.layout,freeze:perf239.freeze},outcome:s.phase,turns:commits.length,renders,stages:[...stamps],hp:g.allies.map(a=>a.hp),wallet:official.wallet(),coverage:[...new Set(commits.map(t=>t.logical))]}))
}else{
 const requested=HERO.indexOf(heroId),check=()=>s.active===requested&&s.story234.units.find(u=>u.id===heroId)?.skills[skill]?.enabled&&s.phase==='ready'
 let n=0
 if(process.env.ABILITY_FINAL_BOSS237){while(s.wave<3){assert(s.phase==='ready');const u=s.story234.units.find(u=>u.id===HERO[s.active]);const k=u.skills.reduce((best,skill,i)=>skill.enabled?i:best,0);assert(g.playback216.manualCast(k));ensure(()=>s.phase==='ready'||s.phase==='won'||s.phase==='lost')}assert.equal(s.wave,3)}
 while(!check()){assert(s.phase==='ready'&&n++<140, 'skill unavailable before result');assert(g.playback216.manualCast(0));ensure(()=>s.phase==='ready'||s.phase==='won'||s.phase==='lost')}
 if(heroId===28&&skill===1&&roster.length>1){const j=g.allies.findIndex((a,j)=>a.hp>0&&j!==4);if(j>=0)assert(g.playback216.manualAlly(j))}
 cues.length=0;calls.length=0;effects.clear();framed=0;hitFrame=null
 assert(g.playback216.manualCast(skill));const action=s.action,actor=s.active;monitor=action;ensure(()=>action.hit);const firstHit=s.clock-action.t
 const r=commits.at(-1);assert.equal(action.actor,actor);assert.equal(r.state.turn,last.turn)
 ensure(()=>s.phase==='ready'||s.phase==='won'||s.phase==='lost');validate()
 const proof={width,speed,stage,mode,hero:heroId,skill,logical:r.logical,turn:r.turn,contact:action.contact,duration:action.dur,actualHit:firstHit,hitFrame,rendered:renders,framesDuringCast:framed,canonical:r.event,canonicalState:r.state,audioRequests:cues.map(x=>({...x,t:+(x.t-action.t).toFixed(6)})),effects:[...effects.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>({name:k,maxCount:v.maxCount,first:+v.first.toFixed(6),last:+v.last.toFixed(6),frames:v.frames}))}
 if(process.env.ABILITY_OUT237)writeFileSync(process.env.ABILITY_OUT237,JSON.stringify(proof))
 console.log(JSON.stringify({hero:proof.hero,skill:proof.skill,stage:proof.stage,speed:proof.speed,logical:proof.logical,contact:proof.contact,duration:proof.duration,actualHit:proof.actualHit,audioRequests:proof.audioRequests,effectCount:proof.effects.length}))
}
const clk=s.clock,pre=callbacks;if(s.phase==='ready'){get('#pause216').onclick();for(let j=0;j<100;j++)tick();assert.equal(s.clock,clk);assert.equal(callbacks,pre);get('#pause216').onclick()}
g.dispose();visual?.dispose();for(const f of foes)f.dispose();plants.dispose();assert.equal(jobs.size,0)
