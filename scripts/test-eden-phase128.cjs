const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const timers=[],sounds=[],fRef={mode:'story'},node=()=>{
 const classes=new Set();
 return {dataset:{},attrs:{},style:{setProperty(k,v){this[k]=v}},classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k),
 toggle(k,on){if(on)classes.add(k);else classes.delete(k)}},setAttribute(k,v){this.attrs[k]=v},remove(){this.gone=true}}
};
const stage=(final=true,hasRig=true)=>{const s=node(),g=node(),gui=node();s.g=g;s.gui=gui;
 s.querySelector=q=>q.includes('garden122')?(final?g:null):q==='.gauge122'?gui:q==='.serpent122'&&hasRig?node():null;
 s.append=n=>{s.title=n;};return s};
const code=fs.readFileSync('web/edenPhase128.js','utf8');
const c=vm.createContext({edenStageNumber106:f=>f.n,edenDusk96:f=>f.enemy>0&&f.n===10&&f.enemy<=f.max/2,
 document:{createElement:node},battleFight105:()=>fRef,battleLater105(...a){timers.push(a)},edenSound95(...a){sounds.push(a)}});
for(const k of ['garden122','edenPhase128'])vm.runInContext(fs.readFileSync('web/'+k+'.js','utf8'),c);
for(let n=1;n<=10;n++)for(let w=1;w<=3;w++){
 const f={n,max:41,enemy:25,hp:21,front44:{wave:w}};
 const intro=c.garden122(f);
 assert.equal(intro.includes('data-eden-finale128'),n===10&&w===3);
 assert.equal(intro.includes('edenFissures128'),n===10&&w===3);
 const dead=c.garden122({...f,enemy:0,hp:0});assert(!dead.includes('restored122'));
}
for(const pace of [1,2]) for(const reduced of [false,true]){
 const s=stage(),f=Object.freeze({n:10,max:41,enemy:20,hp:26,phaseTurn35:1}),sum=Object.freeze({entering:true,wave43:false});s.classList.add('edenDusk96');
 assert(c.edenPhasePrepare128(s,f,sum,pace));assert.equal(s.dataset.edenPhase128,'waiting');assert.equal(s.classList.contains('edenDusk96'),false);
 c.edenPhaseImpact128(s,f,sum);assert.equal(s.dataset.edenPhase128,'roots');assert.equal(s.classList.contains('edenDusk96'),false);
 const sounds0=sounds.length,timers0=timers.length;let settles=0;
 const opened=c.edenPhaseReveal128(s,pace,reduced,()=>{assert(s.title.gone);settles++;});assert(opened);assert(c.edenPhaseReveal128(s,pace,reduced));
 assert.equal(sounds.length-sounds0,+!reduced);assert.equal(timers.length-timers0,1);assert.equal(settles,0);assert.equal(s.dataset.edenPhase128,'revealing');
 assert.equal(s.classList.contains('edenDusk96'),true);assert(s.title.innerHTML.includes('깊어지는 유혹'));assert.equal(s.title.attrs.role,'status');
 const [owner,time,run]=timers.at(-1);assert.equal(owner,fRef);assert.equal(time,(reduced?850:1690)/pace);
 const win=Object.freeze({...f,enemy:0});s.g.classList.add('restored122');assert(c.edenPhasePrepare128(s,win,{},pace));assert.equal(s.g.classList.contains('restored122'),false);
 assert.equal(s.dataset.edenPhase128,'last-hit');assert.equal(s.classList.contains('edenDusk96'),true);
 c.edenPhaseImpact128(s,win,{});assert.equal(s.g.classList.contains('restored122'),true);assert.equal(s.dataset.edenPhase128,'restoring');
 run();assert(s.title.gone);assert.equal(settles,1);assert.equal(s.dataset.edenPhase128,'restoring','old timer cannot restore dusk after win');
}
const out=stage(false);assert(!c.edenPhasePrepare128(out,{enemy:0,hp:20},{},1));assert(!c.edenPhaseReveal128(out,1,false));
const defeated=stage();assert(!c.edenPhasePrepare128(defeated,{enemy:0,hp:0},{},1));assert(!defeated.g.classList.contains('restored122'));
const entering=stage();assert(!c.edenPhasePrepare128(entering,{enemy:41,hp:26},{wave43:3},1));assert(!entering.dataset.edenPhase128);
const css=fs.readFileSync('web/edenPhase128.css','utf8'),html=fs.readFileSync('web/index.html','utf8'),rig=c.serpent122('test');
assert.match(html,/<link rel="stylesheet" href="edenPhase128.css\?v=128"><script src="edenPhase128.js\?v=129"><\/script>/);
assert.match(rig,/mask="url\(#edenCoilFall128\)"/);assert.equal((rig.match(/href="\/garden122-18.webp"/g)||[]).length,4);
const turns=fs.readFileSync('web/fellowship.js','utf8');
assert.match(turns,/const waitForPhaseTitle=reduced&&edenFinale&&v\.entering/);
assert.match(turns,/edenPhaseReveal96\(stage,major,pace,reduced,waitForPhaseTitle\?settleTurn:undefined\)/);
assert.match(turns,/if\(!waitForPhaseTitle\)later\(Math\.max/);
assert(css.includes('prefers-reduced-motion: reduce'));assert(css.indexOf('245ms')<css.indexOf('940ms'));assert(!code.includes('setTimeout')&&!code.includes('requestAnimationFrame'));
console.log('PASS final-arena gate, actual contact ordering at 1x/2x, reduced-motion and old sound, defeat/entry isolation, fight-owned cleanup, versioned asset wiring');
