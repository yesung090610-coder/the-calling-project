// Local-only synthetic UI QA harness: actual deployed HTML/CSS and source HUD
// builders, no WebGL, game session, APIs, reward or persistence. Snapshot state
// is a representative native battle state, not the owner's account.
import {mountHud219} from './pilot/hud219.js'
import {mountBossHud224} from './pilot/bossHud224.js'
import {mountPlaybackUi216} from './pilot/playbackUi216.js'
const q=s=>document.querySelector(s),params=new URLSearchParams(location.search),phase=params.get('phase')||'normal',width=Number(params.get('width')||innerWidth),height=Number(params.get('height')||innerHeight)
const main=q('main');main.removeAttribute('inert');main.removeAttribute('aria-hidden');q('#boot232').hidden=true;q('#veil').hidden=true
document.body.classList.add('team210','team212','team213','team214','team215','team216','team218','team221','team220','official234')
const kits=[['돌풍','홍해','우박','뱀'],['턱뼈 평타','마지막 힘','가사 성문'],['물맷돌','엘라의 한 발','골리앗의 검'],['지휘관의 검격','여리고 성벽 붕괴','태양이 멈춘 날'],['대언의 격려','산꼭대기의 버팀목','싹 난 지팡이의 결계']]
const names=['모세','삼손','다윗','여호수아','아론'],members=['moses','samson','david','joshua','aaron'],ids=[13,26,5,4,28]
const pc=q('#partyCards211'),cards=[]
pc.replaceChildren()
for(let i=0;i<5;i++){const c=document.createElement('div');c.className='partyCard211';c.dataset.member=members[i];c.setAttribute('role','img');c.innerHTML='<strong>'+names[i]+'</strong><div class="life211"><i></i></div>';pc.append(c);cards.push(c)}
const bots=Array.from(q('#skills').querySelectorAll('button')),allies=names.map((name,i)=>({name,hp:phase==='loss'?0:i===1?21:48,max:54,cooldown:kits[i].map(()=>0),toxin218:phase==='fruit'&&i===1?2:0,tempted238:phase==='fruit'&&i===1,storyAbsent234:false})),boss=['boss','fruit','phase2','win','loss'].includes(phase)
const foes=Array.from({length:6},(_,i)=>({name:boss&&i===5?'유혹의 뱀':(i<3?'전':'후')+(i%3+1)+' '+(i<3?'오름덩굴':'독엉겅퀴'),hp:phase==='win'?0:boss&&i===5?114:12,max:boss&&i===5?180:12,row:i<3?0:1,storyId234:boss&&i===5?0:i+1,boss224:boss&&i===5,roster218:{cue:i<3?'덩굴 휘감기':'엉겅퀴 가시탄'}}))
const actor=phase==='aaron'?4:phase==='joshua'?3:phase==='fruit'?1:0,ready=!['counter','win','loss'].includes(phase),state={phase:phase==='win'?'won':phase==='loss'?'lost':phase==='fruit'?'counter':ready?'ready':'counter',wave:boss?3:1,round:boss?20:6,active:actor,target:0,acted:[false,false,false,false,false],joshua220:true,wardAim:1,ward:phase==='aaron'?{unit:allies[1],amount:24,hits:2}:null,shield:0,story234:{stage:boss?10:1,queue:ids,units:ids.map((id,i)=>({id,slot:i,hp:allies[i].hp,max:54})),boss:boss?{intent:phase==='fruit'?'선악과의 유혹':'흙먼지 휩쓸기',pattern:phase==='fruit'?'fruit':'coil',phase:phase==='phase2'?2:1,gauge:phase==='fruit'?5:2,maxGauge:5}:null},boss224:boss?{phase:phase==='phase2'?2:1,gauge:phase==='fruit'?5:2,maxGauge:5,plan:{id:phase==='fruit'?'fruit':'tail',name:phase==='fruit'?'선악과의 유혹':'흙먼지 휩쓸기',targets:[0,1,2,3,4]}}:null}
if(phase==='fruit')state.counter={index:0,groups:[[5]],boss224:{id:'fruit',name:'선악과의 유혹',targets:[1]}}
q('.route207 small').textContent='에덴동산　1-'+(boss?10:1);q('.route207 h1').textContent=boss?'에덴의 뱀':'동산 입구'
q('#bossEntry224').hidden=true
const pb={auto:true,speed:2,paused:false,frozen:false}
let cb
const ctl={state:()=>pb,setAuto:v=>{pb.auto=v;cb?.(pb)},setSpeed:v=>{pb.speed=v;cb?.(pb)},setPaused:v=>{pb.paused=pb.frozen=v;cb?.(pb)},setHidden:()=>{}}
const game={state,allies,foes,targetable:i=>i<3,playback216:ctl,samson:{sound:{muted:()=>true}},bindControls216:f=>{cb=f;f(pb)},select:()=>true}
// Exactly actual native HUD and boss/controls builders.
const hud=mountHud219(document,{buttons:bots,cards,skills:kits}),bHud=mountBossHud224(document);mountPlaybackUi216(game,document,window)
for(let i=0;i<bots.length;i++){const b=bots[i];b.hidden=i>=kits[actor].length;if(!b.hidden){b.querySelector('span').textContent=kits[actor][i];b.querySelector('sub').textContent=actor===4&&i===1?'방패 24 · 삼손':actor===4&&i===2?'생존 동료 회복 +16':'기존 스킬'}}
q('#skills').classList.toggle('aaron214',actor===4);q('#skills').classList.toggle('joshua213',actor===3)
cards.forEach((c,i)=>{if(phase==='aaron'){c.setAttribute('role','button');c.setAttribute('aria-pressed',String(i===1));c.tabIndex=0}})
hud.update(game);bHud.update(game)
if(phase==='phase2'){const b=document.createElement('aside');b.id='edenFinaleBanner238';b.dataset.mode238='phase';b.innerHTML='<small>창세기 3장 · 두 번째 국면</small><strong>깊어지는 유혹</strong>';q('#hud').append(b)}
if(['win','loss'].includes(phase)){q('#veil').hidden=false;q('#again').hidden=false;q('#title').textContent=phase==='win'?'에덴의 뱀 정화 완료':'에덴의 뱀 · 전투 종료';const result=q('.result207'),stars=document.createElement('section');stars.className='resultStars238';stars.innerHTML='<strong>이번 전투 ★☆☆ · 최고 3/3 · 27턴</strong><ul><li>★ 스테이지 승리</li><li>☆ 출전 동료 전원 생존</li><li>☆ 26턴 이내 승리</li></ul>';result.insertBefore(stars,q('#again'));const p=document.createElement('p');p.id='resultStory234';p.textContent=phase==='win'?'말씀 +20 · 출전 동료 친밀도 +1 · 골드 +25 · XP +50':'출전 동료 전원 전투 불능 · 승리 보상 없음';result.insertBefore(p,q('#again'));const go=document.createElement('button');go.textContent=phase==='win'?'다음 스테이지 · 1-2':'편성 바꾸기';result.insertBefore(go,q('#again'))}
if(params.get('overlay')==='touch'){
 const {witness}=await import(location.pathname.endsWith('candidate.html')?'./snapshotCandidate239.js':'./snapshot239.js'),enabled=new Set(witness.touches.map(t=>t.i));
 for(const lab of witness.rects){
  const hostile=lab.i>=5,b=document.createElement(hostile?'button':'div'),center=(lab.rect.x1+lab.rect.x2)/2;
  b.className='hp '+(hostile?'hostile':'friendly');b.dataset.testId=String(lab.i);b.style.transform='translate('+center+'px,'+lab.rect.y2+'px) translate(-50%,-100%)';b.innerHTML='<span>'+lab.name+' '+lab.hp+'</span><i><em style="width:100%"></em></i><b></b><small class="venom" hidden></small>';
  if(hostile){b.disabled=!enabled.has(lab.i);b.onclick=()=>{document.documentElement.dataset.qaSelected=String(lab.i)}}
  q('#bars').append(b)
 }
 document.documentElement.dataset.qaOverlap=JSON.stringify({a:witness.a,b:witness.b,area:witness.area})
}
document.documentElement.dataset.qaReady='1'
