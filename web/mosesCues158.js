// The renderer is the single source of truth for the physical prop. FX only
// draws the serpent while rod geometry is off, then yields to the returning rod.
function mosesProjectCues158(ctl){
 const c=ctl.canvas,r=c.getBoundingClientRect();
 if(!(r.width>0&&r.height>0&&c.clientWidth>0&&c.clientHeight>0))return null;
 const at=p=>({x:r.left+p.x*r.width/c.clientWidth,y:r.top+p.y*r.height/c.clientHeight});
 return {t:ctl.time,tip:at(ctl.tip),butt:at(ctl.butt),rod:ctl.staffVisible};
}
function stagePoint158(stage,p,w=stage.clientWidth,h=stage.clientHeight){
 const r=stage.getBoundingClientRect();
 return [(p.x-r.left)*w/(r.width||w),(p.y-r.top)*h/(r.height||h)];
}
function snakeTarget158(stage,target){
 const mark=target.querySelector('.contact52'),r=(mark||target.querySelector('svg')||target).getBoundingClientRect();
 return stagePoint158(stage,{x:r.left+r.width*.5,y:r.top+r.height*(mark?.49:.89)});
}
const snakeFlights158=new WeakMap();
function snakeContact158(f){return snakeFlights158.get(f)?.contact||0}
function stopMosesSnake158(f){snakeFlights158.get(f)?.stop?.()}
function beginMosesSnake158(f,resolve){
 if(snakeFlights158.has(f)||!mosesWindEligible157(f)||matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
 const board=document.querySelector('.arena'),stage=board?.querySelector('.duel'),actor=stage?.querySelector('[data-unit="13"]'),mark=targetIndex(f),foe=stage?.querySelector('[data-enemy="'+mark+'"]');
 if(!stage?.isConnected||!actor?.classList.contains('mosesBattleReady144')||!actor.cue158?.()||!foe||foe.hidden)return false;
 const pace=fastMode?2:1,turn=f.turn,scope=battleScope105(f);
 const p={contact:0,stop:null};
 snakeFlights158.set(f,p);board.setAttribute('aria-busy','true');
 castMosesBattle144(f,actor,foe,0,true,mosesTiming45[0][1],pace,false,()=>!!battleExitPending105);
 const fx=snakeFloor158(stage,actor,foe,{
  valid:()=>battleCurrent105(f)&&(p.contact||board.isConnected&&foe.isConnected&&!foe.hidden&&f.turn===turn&&targetIndex(f)===mark&&canAim32(f,mark)),
  paused:()=>!!battleExitPending105||document.hidden,
  add:n=>scope.nodes.add(n),
  remove:n=>{scope.nodes.delete(n);snakeFlights158.delete(f);if(!p.contact&&board.isConnected)board.removeAttribute('aria-busy')},
  fallback:()=>{
   if(p.contact||!battleCurrent105(f)||!board.isConnected)return;
   board.removeAttribute('aria-busy');
   // Keep the pending marker active during this sync fallback; the normal
   // existing 2D skill executes, without scheduling a new snake out of it.
   resolve();
  },
  arrive:()=>{
   p.contact=pace;board.removeAttribute('aria-busy');resolve();
   const newStage=document.querySelector('.arena .duel');
   const newActor=newStage?.querySelector('[data-unit="13"]');
   return newStage?.isConnected&&newActor?{stage:newStage,actor:newActor}:null;
  }
 });
 p.stop=fx;return true;
}
function snakeFloor158(stage,actor,target,opts={}){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('class','staffSnake158');svg.setAttribute('aria-hidden','true');
 svg.innerHTML='<g class="snakeSkin158"><path class="snakeShadow158" fill="none" stroke="#142d1f" opacity=".58" stroke-width="8.3" stroke-linecap="round"/><path class="snakeBody158" fill="none" stroke="#31553b" stroke-width="6.8" stroke-linecap="round"/><path class="snakeScales158" fill="none" stroke="#8fd580" stroke-width="3.4" stroke-linecap="round"/><path class="snakeShine158" fill="none" stroke="#d5ed8b" stroke-width=".82" stroke-linecap="round"/><g class="snakeHead158"><path fill="#81b267" stroke="#294c33" stroke-width="1.45" d="M-7 0Q-4-6 7-3.4L12-.5 8 3.4Q0 6-7 1Z"/><circle fill="#f6d983" cx="5.5" cy="-1.75" r="1.25"/><path d="M5.5-2.7v1.85" stroke="#253829" stroke-width=".85"/></g></g><ellipse class="staffRecall158" rx="9" ry="4" fill="none" stroke="#e2f2aa" stroke-width="2"/>';
 const skin=svg.querySelector('.snakeSkin158'),shadow=svg.querySelector('.snakeShadow158'),body=svg.querySelector('.snakeBody158'),scales=svg.querySelector('.snakeScales158'),shine=svg.querySelector('.snakeShine158'),head=svg.querySelector('.snakeHead158'),recall=svg.querySelector('.staffRecall158');
 stage.append(svg);opts.add?.(svg);
 let raf=0,from=null,to=null,arrived=false,done=false,known=false,last=-1,frozen=0;
 const gone=()=>{if(done)return;done=true;cancelAnimationFrame(raf);svg.remove();opts.remove?.(svg)};
 const lim=(a,l=0,h=1)=>Math.max(l,Math.min(h,a));
 const ease=x=>{x=lim(x);return x*x*(3-2*x)};
 function paint(x,y,dx,dy,pathLen,phase,alpha){
  const L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,N=8;
  const pts=Array.from({length:N},(_,i)=>{
   const u=i/(N-1),v=Math.sin(i*1.07+phase)*Math.sin(u*Math.PI)*Math.min(6,pathLen*.13);
   return [x-ux*pathLen*u-uy*v,y-uy*pathLen*u+ux*v];
  });
  const str=(off=0)=>pts.map(([a,b],i)=>(i?'L':'M')+a.toFixed(1)+' '+(b+off).toFixed(1)).join('');
  shadow.setAttribute('d',str(3.4));body.setAttribute('d',str());scales.setAttribute('d',str(-.7));shine.setAttribute('d',str(-1.5));
  head.setAttribute('transform','translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')');
  skin.style.opacity=String(alpha);
 }
 function tick(){
  if(done||!stage.isConnected||stage.closest('dialog:not([open])')||opts.valid&&!opts.valid()){gone();return}
  if(opts.paused?.()){raf=requestAnimationFrame(tick);return}
  const cue=actor.cue158?.();
  if(!cue){opts.fallback?.();gone();return}
  const t=cue.t;
  if(t>0)known=true;
  if(known&&t===0&&arrived){gone();return}
  if(t===last){if(++frozen===50&&!arrived){opts.fallback?.();gone();return}}else{last=t;frozen=0}
  const w=stage.clientWidth,h=stage.clientHeight;
  const view='0 0 '+w+' '+h;if(svg.getAttribute('viewBox')!==view)svg.setAttribute('viewBox',view);
  if(t>=.84&&t<1.84&&!arrived){
   const floor=stagePoint158(stage,cue.tip);
   // Follow the same single model through floor/transform; once moving the
   // projected source stays unchanged while a living target can resize/move.
   if(!from||t<.94)from=floor;
   to=snakeTarget158(stage,target);
  }
  if(from&&to&&t>=.90&&t<1.71&&!cue.rod){
   const u=lim((t-.94)/.64),dx=to[0]-from[0],dy=to[1]-from[1];
   const wave=Math.sin(u*Math.PI)*Math.sin(u*Math.PI*2.5)*Math.min(10,Math.hypot(dx,dy)*.095);
   const x=from[0]+dx*u,y=from[1]+dy*u+wave;
   // During uncoil the snake consumes the rod rather than appearing beside it.
   paint(x,y,dx,dy,Math.min(30,Math.hypot(dx,dy)*Math.max(.11,u*.56))*ease((t-.90)/.11),t*21,t>1.58?1-ease((t-1.58)/.13):ease((t-.9)/.076));
   svg.dataset.phase158=t<.99?'uncoil':'slither';
  }else{skin.style.opacity='0';svg.dataset.phase158=t<.90?'rod-drop':t>=1.84?'rod-return':'recall'}
  if(t>=1.58&&!arrived){
   arrived=true;
   svg.dataset.phase158='contact';svg.dataset.impact158=t.toFixed(3);
   const next=opts.arrive?.();
   if(next){
    stage=next.stage;actor=next.actor;stage.append(svg);
    // The cue at arrival has done the only damage-bearing action. Any remaining
    // trace is wind/recall light, never another attacker or another prop.
   }
  }
  if(from&&to&&arrived&&t>=1.65&&t<1.84){
   const u=ease((t-1.65)/.19),x=to[0]+(from[0]-to[0])*u,y=to[1]+(from[1]-to[1])*u;
   recall.setAttribute('cx',x);recall.setAttribute('cy',y);
   recall.style.opacity=String(Math.sin(u*Math.PI)*.66)
  }else recall.style.opacity='0';
  if(t>=2.237||known&&t===0&&arrived){gone();return}
  raf=requestAnimationFrame(tick);
 }
 raf=requestAnimationFrame(tick);return gone;
}
