import * as T from 'three'
import {context232,queuedModels232,firstFrame232} from './startup232.js'
import {storyAudio229} from './storyAudio229.js'
import {createBattleFrame229} from './mobileFrame229.js'
import {memoStoryChips229} from './memoStoryChips229.js'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {loadPlantPack223} from './plantRig223.js'
import {createStoryCast229,STORY_MODELS229} from './storyCast229.js'
import {makeStoryScenery229} from './storyScenery229.js'
import {HERO_IDS229} from './storyProtocol229.js'
import {teamCamera215} from './teamView215.js'
import {frameJericho221} from './jerichoWall221.js'
import {skyCutActive221} from './joshuaSun221.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), smooth=n=>{n=clamp(n,0,1);return n*n*(3-2*n)}
const chipHeight=16,chipWidth=50
// Compact bars, not touch targets. Target selection uses the labelled 44px picker.
export function layoutStoryChips229(points,w,h){
 const placed=[],out=[];for(const q of [...points].filter(x=>!x.hidden).sort((a,b)=>a.y-b.y||a.i-b.i)){
 let bx=0,by=0,min=Infinity
 for(const dy of [0,-1,1,-2,2,-3,3,-4,4])for(const dx of [0,-.5,.5,-1,1,-1.5,1.5,-2,2]){
  const x=clamp(q.x+dx*(chipWidth+2),chipWidth/2+2,w-chipWidth/2-2),y=clamp(q.y+dy*(chipHeight+2),chipHeight/2+2,h-chipHeight/2-2)
  const overlaps=placed.reduce((sum,p)=>sum+Math.max(0,chipWidth+2-Math.abs(x-p.x))*Math.max(0,chipHeight+2-Math.abs(y-p.y)),0)
  const cost=(x-q.x)**2*1.25+(y-q.y)**2+overlaps*100000;if(cost<min){bx=x;by=y;min=cost}
 }out[q.i]={x:bx,y:by};placed.push(out[q.i])
 }return out
}
function release(...roots){const g=new Set(),m=new Set(),tex=new Set(),sk=new Set();for(const scene of roots)scene?.traverse?.(o=>{if(o.geometry)g.add(o.geometry);if(o.skeleton)sk.add(o.skeleton);for(const a of [].concat(o.material||[])){m.add(a);for(const t of Object.values(a))if(t?.isTexture)tex.add(t);for(const u of Object.values(a.uniforms||{}))if(u.value?.isTexture)tex.add(u.value)}});sk.forEach(v=>v.dispose());g.forEach(v=>v.dispose());m.forEach(v=>v.dispose());tex.forEach(v=>{v.dispose();v.image?.close?.()})}
export async function createStoryView229(host,{stage,signal,roster=HERO_IDS229,sound=true,onCue=()=>{},onSelect=()=>{},onFirstFrame=()=>{},onFailure=()=>{}}){
 const canvas=host.querySelector('canvas'),labels=host.querySelector('.svLabels229'),scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,90)
 let renderer,cast,scenery,destroyed=false,st=null,animation=null,last=0,width=1,height=1,clock=0,speed=1,paused=false,observer,loading=true
 const chip=[],words=[],list=[],loader=host.clientWidth<680?queuedModels232(new GLTFLoader(),2,signal):new GLTFLoader();let marker=null,ownedModels=[],sky=false,presented=false;const audio=storyAudio229(sound)
 const pump=createBattleFrame229(now=>{try{draw(now)}catch(e){if(!destroyed){console.error('Eden Story frame failed',e);dispose();onFailure('draw')}}}),solve=memoStoryChips229(layoutStoryChips229)
 function setSky(yes){if(sky===yes)return;sky=yes;labels.style.visibility=yes?'hidden':'';if(yes&&marker)marker.visible=false}
 function syncFrame(){last=0;audio.pause(paused||document.hidden);pump.suspend(paused||document.hidden)}
 function dispose(){if(destroyed)return;destroyed=true;pump.dispose();audio.close();last=0;observer?.disconnect();document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',lost);canvas.removeEventListener('pointerup',pick);signal?.removeEventListener('abort',dispose)
  setSky(false);if(animation){animation.finish();animation=null}cast?.dispose();if(!loading)release(scene,...ownedModels);ownedModels=[];// This view creates its own renderer + canvas on every opening. dispose()
  // frees Three caches but does not surrender the private GL context.
  const canRelease=renderer&&!renderer.getContext?.()?.isContextLost?.();renderer?.dispose();if(canRelease)renderer.forceContextLoss?.();labels.replaceChildren()}
 function lost(e){e.preventDefault();if(!destroyed){dispose();onFailure('3D 그래픽 연결이 중단됐어요. 기존 2D로 돌아가 주세요.')}}
 function visibility(){if(!destroyed)syncFrame()}
 function size(){width=Math.max(1,host.clientWidth);height=Math.max(1,host.clientHeight);camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.65,window.devicePixelRatio||1,Math.sqrt(1400000/(width*height))));renderer.setSize(width,height,false);if(paused&&!document.hidden&&!destroyed){layout();paintWords();renderer.render(scene,camera)}}
 try{
  renderer=new T.WebGLRenderer({canvas,context:context232(canvas),antialias:true});renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  canvas.addEventListener('webglcontextlost',lost);signal?.addEventListener('abort',dispose,{once:true});if(signal?.aborted)throw Error('closed')
  const results=await Promise.allSettled([makeStoryScenery229(scene),Promise.allSettled(STORY_MODELS229.map((f,i)=>roster.includes(HERO_IDS229[i])?loader.loadAsync(f):null)),loadPlantPack223(loader),Promise.resolve(null)])
  const models=results[1].status==='fulfilled'?results[1].value:[],pack=results[2].value?.pack
  if(destroyed||results.some(x=>x.status!=='fulfilled')||models.length!==5||models.some(x=>x.status!=='fulfilled')||!pack){models.forEach(x=>release(x.value?.scene));release(results[3].value?.scene);pack?.dispose();throw Error(destroyed?'closed':'전장 또는 캐릭터 원본을 모두 불러오지 못했어요.')}
  ownedModels=models.flatMap(x=>x.value?.scene?[x.value.scene]:[]);scenery=results[0].value;cast=createStoryCast229(scene,models.map(x=>x.value),pack,results[3].value,{compact:host.clientWidth<680,roster});loading=false
  const ring=new T.Mesh(new T.RingGeometry(.52,.57,32),new T.MeshBasicMaterial({color:0xeab25e,side:T.DoubleSide,depthWrite:false,transparent:true,opacity:.88}));ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(marker=ring)
  const addLabel=(style)=>{const d=document.createElement('span');d.className=style;d.hidden=true;labels.appendChild(d);return d}
  for(let i=0;i<11;i++){const d=addLabel('svChip229 '+(i<5?'ally229':'foe229'));const name=document.createElement('b'),bar=document.createElement('i');d.append(name,bar);chip.push({d,name,bar})}
  for(let i=0;i<12;i++)words.push(addLabel('svHit229'))
  size();observer=new ResizeObserver(size);observer.observe(host);canvas.addEventListener('pointerup',pick);document.addEventListener('visibilitychange',visibility);visibility()
 }catch(e){loading=false;if(destroyed)release(scene,...ownedModels);else dispose();throw e}
 function project(p){const a=p.clone().project(camera);return{x:(a.x*.5+.5)*width,y:(.5-a.y*.5)*height}}
 function layout(){if(!st)return;const q=[],all=[...st.allies,...st.enemies];all.forEach((u,i)=>{const entity=i<5?cast.allies[u.slot]:cast.byId().get(u.id),p=entity.root.getWorldPosition(V());p.y+=i<5?(u.id===5?2.12:2.57):u.kind==='boss'?3.64:entity.skin?.template.H*.82+.12||1.7;q.push({...project(p),i,hidden:u.hp<=0})})
 const out=solve(q,width,height);out.forEach((p,i)=>{const ch=chip[i],x=p.x.toFixed(1),y=p.y.toFixed(1);if(ch.x!==x){ch.d.style.left=x+'px';ch.x=x}if(ch.y!==y){ch.d.style.top=y+'px';ch.y=y}})}
 function pick(e){if(!st||animation)return;const b=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/width*2-1,1-(e.clientY-b.top)/height*2),camera)
 const hittable=st.enemies.filter(x=>x.canAim).map(u=>cast.byId().get(u.id));for(const h of ray.intersectObjects(hittable.map(u=>u.root),true)){if(!h.object.isMesh)continue;let a=h.object;while(a){const f=hittable.find(v=>v.root===a);if(f){onSelect(f.id);return}a=a.parent}}}
 function show(side,id,text,color){const p=cast.anchor(side,id);if(!p)return;const i=list.findIndex(x=>x==null);const k=i<0?(list.length<words.length?list.length:0):i;list[k]={p,at:clock};words[k].hidden=false;words[k].textContent=text;words[k].style.color=color}
 function paintWords(){for(let i=0;i<list.length;i++){const item=list[i];if(!item)continue;const d=clock-item.at;if(d>.78){words[i].hidden=true;list[i]=null;continue}const s=project(item.p);words[i].style.left=clamp(s.x,17,width-17)+'px';words[i].style.top=clamp(s.y-21*d,9,height-9)+'px';words[i].style.opacity=Math.min(1,(.79-d)*4)}}
 function draw(now){if(destroyed||document.hidden||paused)return;const dt=Math.min(.07,last?(now-last)/1000:0)*speed;last=now;clock+=dt;scenery.breeze.value=clock
 const a=animation;if(a){a.age+=dt;const m=a.m;cast.sample(dt,a.age);audio.sample(a.age,m);if(!a.touched&&a.age>=m.contact){a.touched=true
 for(const h of (a.event.hits||[]).filter(h=>!h.periodic))show('enemy',h.target,h.damage>0?'−'+h.damage:'막음',h.periodic?'#ddacff':h.critical?'#ffbc52':'#ffdfab');for(const h of a.event.heals||[])show('ally',h.slot,'+'+h.amount,'#a0ffba')
 if(m.v==='ward'&&Number.isInteger(a.event.allyTarget))show('ally',a.event.allyTarget,'보호','#aee8fa')
 if(!a.event.hits?.length&&!a.event.heals?.length&&m.v!=='ward')for(const u of a.before.allies.filter(x=>x.hp>0))if(a.state.field?.ward>a.before.field?.ward)show('ally',u.slot,'보호','#aee8fa')
 }if(!a.ticked&&a.age>=m.dur+.22){a.ticked=true;for(const h of (a.event.hits||[]).filter(h=>h.periodic))show('enemy',h.target,'−'+h.damage,'#ddacff');if(Number.isInteger(a.state.bonus))show('ally',a.state.bonus,'추가 행동','#f9d082')}
 if(!a.counter&&a.age>=m.dur+.37){a.counter=true;for(const g of a.event.wardGuards||[])if(g.absorbed>0)show('ally',g.slot,'방패 '+g.absorbed,'#f9d082');for(const c of a.event.counters||[])show('ally',c.slot,c.kind==='poison'?'독 −'+c.damage:c.damage?'−'+c.damage:'막음',c.kind==='poison'?'#ddbaff':'#ffc6ad')}
 if(a.age>=a.end){animation=null;a.finish()}
 }else cast.sample(dt)
 const p=cast.active(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,cam={kind:p?.v==='gate'?2:p?.v==='pillars'||p?.v==='jericho'?1:null,samson:p?.v==='gate'||p?.v==='pillars',active:p?.v==='jericho'?3:null,t:a?.age??0,dur:p?.dur??1,reduced,allies:cast.allies,foes:cast.foes}
 const normal=teamCamera215(camera,cam);if(p?.v==='jericho')frameJericho221(camera,normal,cam);cast.renderImpact(camera)
 setSky(!!a&&p?.v==='sun'&&skyCutActive221(a.age,reduced))
 if(st){const f=cast.byId().get(st.aim);marker.visible=!sky&&!!f&&f.hp>0&&st.status==='active';if(marker.visible){marker.position.copy(f.root.position);marker.position.y+=.035;marker.scale.setScalar(f.boss224?1.6:1)}}
 if(!sky){layout();paintWords()}renderer.render(scene,camera)
 if(!presented&&st){if(!firstFrame232(renderer))throw Error('empty or lost frame');presented=true;onFirstFrame()}
 }
 async function apply(s){setSky(false);if(s.stage===10&&s.wave===3&&!cast.boss){
  const asset=await loader.loadAsync('serpentBoss224.glb')
  if(destroyed){release(asset.scene);throw Error('closed')}
  cast.setBoss(asset)
 }cast.apply(s);st=s;for(const [i,u]of [...s.allies,...s.enemies].entries()){const ch=chip[i];ch.d.hidden=u.hp<=0;ch.name.textContent=i<5?u.name:(u.kind==='boss'?'보스':(u.row==='front'?'전':'후')+(u.slot%3+1))+' '+u.name;ch.bar.style.setProperty('--hp',(u.maxHp?100*u.hp/u.maxHp:0)+'%');ch.d.classList.toggle('isAim229',i>=5&&u.id===s.aim);ch.d.title=u.name+' · '+u.hp+' / '+u.maxHp}layout();pump.start()}
 function play(before,event,state){return new Promise((finish,reject)=>{if(destroyed){reject(Error('closed'));return}try{const m=cast.start(event,state);audio.begin(m.v);onCue(event.tag||'행동');animation={before,event,state,m,age:0,end:m.dur+(event.counters?.length||event.wardGuards?.length||event.counter?.source!=null?.78:event.hits?.some(h=>h.periodic)?.66:.32),finish}}catch(e){reject(e)}})}
 return {apply,play,cancel:dispose,unlock:audio.unlock,setMuted:audio.mute,setSpeed(v){speed=v===2?2:1;audio.speed(speed)},setPaused(v){paused=!!v;syncFrame()},supportsStage(n){return n>=1&&n<=10}}
}
