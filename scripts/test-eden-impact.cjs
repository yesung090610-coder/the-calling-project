const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const code=fs.readFileSync(path.join(__dirname,'../web/eden93fx.js'),'utf8');
for(const pace of [1,2]) for(const pattern of ['bite','coil','fruit']){
 let now=0,n=0,q=new Map(),phases=[],audio=[],reduced=false;
 const gradient={addColorStop(){}};let point=0;
 const graphics=new Proxy({}, {get(_k,k){return (...args)=>{
  if(k==='createRadialGradient'){assert(args.every(Number.isFinite));return gradient}
  if(k==='moveTo'||k==='lineTo'||k==='ellipse')assert(args.every(Number.isFinite));
  if(k==='ellipse')point++;
 }}});
 const rect=(left,top,width,height)=>({left,top,width,height});
 const stage={isConnected:true,getBoundingClientRect:()=>rect(5,9,374,315),append(el){phases.push(el);el.isConnected=true},contains(el){return !el.foreign}};
 const unit=(x,visible=true)=>({getBoundingClientRect:()=>rect(x,74,visible?65:0,128)});
 const u=unit(72),v=unit(119),source={...unit(266),querySelector:()=>({...unit(266),classList:{contains:()=>true}})},targets=[u,v,u,unit(199,false),{...u,hidden:true},{...u,foreign:true}];
 const env=vm.createContext({window:{devicePixelRatio:3},s:{fx:true},noteHz:(...a)=>audio.push(a),matchMedia:()=>({matches:reduced}),performance:{now:()=>now},requestAnimationFrame:fn=>(q.set(++n,fn),n),cancelAnimationFrame:id=>q.delete(id),document:{createElement:tag=>({tag,dataset:{},getContext:()=>graphics,setAttribute(){},remove(){this.isConnected=false;}})}});
 vm.runInContext(code,env);
 const render=t=>{now=t;const frames=[...q];q.clear();for(const [,f] of frames)f(t)};
 const contact=env.edenSkillFx93(stage,source,targets,pattern,pace,600);
 assert.equal(phases[0].tag,'canvas');assert.equal(phases[0].width,748);
 render(250/pace);assert.equal(audio.length,0);
 render(599/pace);assert.equal(audio.length,0);
 point=0;now=600/pace;contact();assert.equal(point,pattern==='coil'?4:pattern==='fruit'?2:1);
 const a=audio.length;assert(a>0);contact();assert.equal(audio.length,a);
 render(960/pace);assert(phases[0].isConnected);
 render(1400/pace);assert(!phases[0].isConnected);assert.equal(q.size,0);
 reduced=true;assert.equal(env.edenSkillFx93(stage,source,targets,pattern,pace,600),undefined);assert.equal(phases.length,1);
 reduced=false;env.edenSkillFx93(stage,source,[u],pattern,pace,600);
 render(2400/pace);assert(!phases[1].isConnected);assert.equal(audio.length,a);
}
console.log('PASS distinct canvas hits, exact contact and audio, deduped targets, 1× / 2×, cleanup and reduced motion');

// Exercise the full cinematic compositor at desktop and phone sizes with non-degenerate, skill-specific shapes.
const scene=fs.readFileSync(path.join(__dirname,'../web/eden95scene.js'),'utf8');
const env=vm.createContext({});
vm.runInContext(scene,env);
for(const [w,h] of [[368,290],[674,366]]){
 const from=[w*.78,h*.58],marks=[[w*.33,h*.72],[w*.12,h*.82],[w*.45,h*.76]];
 for(const dusk of [false,true])for(const p of ['bite','coil','fruit'])for(const [shot,age] of [[0,null],[.78,null],[1,0],[1,.42],[1,.98]]){
  const calls={};
  const canvas=new Proxy({}, {get(_t,k){return (...args)=>{
   calls[k]=(calls[k]||0)+1;
   if(['moveTo','lineTo','ellipse','bezierCurveTo','scale','translate','createLinearGradient','createRadialGradient'].includes(k))assert(args.every(Number.isFinite),p+':'+k);
   return {addColorStop(off,col){assert(off>=0&&off<=1&&typeof col==='string')}};
  }}});
  env.edenStage95(canvas,w,h,from,p==='coil'?marks:marks.slice(0,1),p,shot,age,dusk);
  if(shot>.7&&p==='coil')assert(calls.lineTo>200&&calls.createLinearGradient>=1);
  if(shot>.7&&p==='fruit')assert(calls.bezierCurveTo>=2);
  if(shot>.7&&p==='bite')assert(calls.lineTo>=52);
 }
}
console.log('PASS phone and desktop set-piece geometry: bite trail, earthen wall, and temptation petals');
for(const pace of [1,2])for(const dark of [true,false])for(const skill of ['coil','fruit','bite']){
 const motions=[];
 const animate=(keys,opts)=>motions.push({keys,opts});
 const unit={getBoundingClientRect:()=>({left:50}),querySelector:()=>({animate})};
 const stage={clientWidth:368,classList:{contains:()=>dark},animate};
 env.edenImpactMotion95(stage,{getBoundingClientRect:()=>({left:280})},Array(skill==='coil'?5:1).fill(unit),skill,pace);
 const camera=motions.pop();
 assert.equal(camera.keys.at(-1).scale,1);
 assert(camera.keys[1].scale>1);
 assert.equal(motions.length,skill==='coil'?5:1);
 for(const {keys,opts} of [...motions,camera]){
  assert(keys.every((k,i)=>!i||keys[i-1].offset<k.offset));
  assert((opts.duration+(opts.delay||0))*pace<={bite:560,coil:920,fruit:1030}[skill]);
 }
}
console.log('PASS camera reset and reaction timing at both speeds in both phases');
