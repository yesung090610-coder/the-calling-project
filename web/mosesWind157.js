// A single Eden 1-1 attack presentation owns launch and contact. It does not
// calculate damage or change meters. The existing act() runs when it lands.
const mosesFlights157=new WeakMap(),mosesRelease157=220;
const mosesFlightTime171=d=>boundWind157(530+Math.hypot(d[0],d[1])*.53,580,790);
const boundWind157=(x,l,h)=>Math.min(h,Math.max(l,x));
function mosesWindEligible157(f){
 return (typeof mosesBattleEnabled144!=='undefined'&&mosesBattleEnabled144.has(f))||f?.mode==='story'&&f.chapter===0&&f.edenStage106===1;
}
function mosesWindImpact157(f){return mosesFlights157.get(f)?.contact?.pace||0}
function stopMosesWind157(f){
 const p=mosesFlights157.get(f);
 if(!p)return;
 mosesFlights157.delete(f);
 if(p.frame)cancelAnimationFrame(p.frame);
 p.scope?.nodes.delete(p.node);p.node?.remove();
 if(p.board?.isConnected)p.board.removeAttribute('aria-busy');
}
function mosesWindAnchor157(stage,actor,foe){
 const view=stage.getBoundingClientRect(),w=stage.clientWidth,h=stage.clientHeight;
 if(!(view.width>0&&view.height>0&&w>0&&h>0))return null;
 const toX=x=>(x-view.left)*w/view.width,toY=y=>(y-view.top)*h/view.height;
 const jewel=actor.tip143?.()||actor.querySelector('.spark71')?.getBoundingClientRect();
 const r=actor.querySelector('svg.traveler')?.getBoundingClientRect()||actor.getBoundingClientRect();
 const a=jewel?.width>0?[toX(jewel.left+jewel.width*.5),toY(jewel.top+jewel.height*.5)]:[toX(r.left+r.width*.79),toY(r.top+r.height*.25)];
 const art=foe.querySelector('svg.traveler,svg')||foe;
 const b=typeof plantContactPoint127==='function'?plantContactPoint127(art,view,w,h):(()=>{const f=art.getBoundingClientRect();return [toX(f.left+f.width/2),toY(f.top+f.height*.48)]})();
 return [a,b];
}
function mosesWindPoint157(a,b,t){
 const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
 const wobble=boundWind157(len*.06,4,15)*Math.sin(Math.PI*t)*Math.sin(t*Math.PI*2.6);
 return [a[0]+dx*t-dy/len*wobble,a[1]+dy*t+dx/len*wobble];
}
function mosesWindGraphic157(){
 const node=document.createElementNS('http://www.w3.org/2000/svg','svg');
 node.setAttribute('class','mosesWind157');
 node.setAttribute('aria-hidden','true');
 node.setAttribute('viewBox','-64 -23 90 46');
 node.setAttribute('focusable','false');
 // Painted helices recede into the wake; the visible eye has no fill.
 node.innerHTML=`<g fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g class="windWake158">
   <path stroke="#146e76" opacity=".58" stroke-width="5.5" d="M-79 7C-65 5-56-13-44-13S-32 12-18 13Q-9 13-4 3M-53 15q17 5 30-12"/>
   <path stroke="#69c9c6" opacity=".9" stroke-width="2.4" d="M-84 2C-72 4-62 10-49 9S-36-15-21-15q12 0 18 15M-67-10C-54-15-50-1-43 5"/>
   <path stroke="#c9fbec" stroke-width="2.2" d="M-75 7c11 1 21-18 30-18 11 0 12 19 26 22Q-9 9-6-1M-50 13Q-36 18-24 3M-81 1l4 1"/>
   <path stroke="#fffae7" stroke-width="1.1" d="M-60-8q13-10 23 8M-40 6q12 12 20 7M-25-13l5-.6"/>
   <g class="leaves159" fill="#c4e5bc" stroke="#5d9a80" stroke-width=".9"><path d="M-57-7q5-7 9-4q-5 5-9 4M-32 13q6-1 8 4q-5 0-8-4"/></g>
  </g>
  <g transform="scale(.72 1)">
   <g class="windTurn158">
    <path stroke="#2c6b71" opacity=".78" stroke-width="5.3" d="M-17 11C-30-7-9-27 9-20Q20-18 20-5M21 1C23 21 0 27-14 15"/>
    <path stroke="#7fe4d9" stroke-width="3.2" d="M-19 10C-27-4-12-23 4-20M18-11C28 2 13 22-1 20Q-8 20-12 16"/>
    <path stroke="#e3fff2" stroke-width="2.3" d="M-18-6Q-10-25 7-18M18-8Q22 3 13 12Q5 20-7 15"/>
    <path stroke="#64b8ba" stroke-width="1.7" d="M-11-4Q-6-15 5-10M11 6Q4 16-5 10"/>
    <path stroke="#fff9da" stroke-width="1.3" d="M-24 0q0-10 11-15M3 23q13-2 19-14"/>
   </g>
  </g></g>`;
 return node;
}
function beginMosesWind157(f,resolve){
 if(mosesFlights157.has(f)||!mosesWindEligible157(f)||matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
 const board=document.querySelector('.arena'),stage=board?.querySelector('.duel'),actor=stage?.querySelector('[data-unit="13"]');
 const mark=targetIndex(f),foe=stage?.querySelector('[data-enemy="'+mark+'"]');
 if(!stage?.isConnected||!actor||!foe||foe.hidden)return false;
 const anchors=mosesWindAnchor157(stage,actor,foe);
 if(!anchors||!anchors.flat().every(Number.isFinite))return false;
 const pace=fastMode?2:1,flight=mosesFlightTime171([anchors[1][0]-anchors[0][0],anchors[1][1]-anchors[0][1]]);
 const node=mosesWindGraphic157(),scope=battleScope105(f);
 const turn=f.turn,p={frame:0,board,node,scope,contact:null};
 mosesFlights157.set(f,p);
 board.setAttribute('aria-busy','true');
 node.dataset.phase157='ready';node.dataset.turn157=String(f.turn);node.dataset.target157=String(mark);
 node.dataset.launch157=String(mosesRelease157);node.dataset.flight157=flight.toFixed(1);
 node.dataset.pace157=String(pace);
 // The optical core stays attached to the current model tip until release.
 stage.append(node);scope.nodes.add(node);
 if(actor.classList.contains('mosesBattleReady144')&&typeof castMosesBattle144==='function')
  castMosesBattle144(f,actor,foe,null,false,mosesRelease157,pace,false);
 else if(typeof poseHero56==='function')poseHero56(actor,13,mosesRelease157,pace,{skill:false,burst:false,assist:false});
 let last=performance.now(),elapsed=0,origin=null;
 const paint=(point,angle,size,alpha)=>{
  // x=0 is the SVG's visible head, not its geometric bounding box center.
  node.style.transform='translate('+point[0].toFixed(2)+'px,'+point[1].toFixed(2)+'px) rotate('+angle.toFixed(3)+'rad) scale('+size.toFixed(3)+') translate(-71.111%,-50%)';
  node.style.opacity=String(alpha);
 };
 function land(){
  // Clearing busy and applying the very same rule function is one sync step.
  // Any reentrant click while the board is being replaced sees the same guard.
  p.frame=0;p.contact={pace};
  board.removeAttribute('aria-busy');
  try{resolve()}finally{mosesFlights157.delete(f);scope.nodes.delete(node);node.remove()}
 }
 function frame(now){
  p.frame=0;
  if(!battleCurrent105(f)||!board.isConnected||!foe.isConnected||foe.hidden||f.turn!==turn||targetIndex(f)!==mark||!canAim32(f,mark)){stopMosesWind157(f);return}
  if(battleExitPending105||document.hidden){last=now;p.frame=requestAnimationFrame(frame);return}
  elapsed+=boundWind157(now-last,0,70)*pace;last=now;
  // Read the moving anchors before changing any presentation styles.
  const points=mosesWindAnchor157(stage,actor,foe)||anchors;
  const [a,b]=points,size=boundWind157(stage.clientWidth/478,.62,1);
  node.style.setProperty('--spin159',elapsed*.69+'deg');
  if(elapsed<mosesRelease157){
   paint(a,Math.atan2(b[1]-a[1],b[0]-a[0]),(.22+.49*(elapsed/mosesRelease157)**2)*size,boundWind157((elapsed-74)/90,0,.87));
  }else{
   if(!origin){origin=a;node.dataset.phase157='flight';elapsed=mosesRelease157;}
   const progress=boundWind157((elapsed-mosesRelease157)/flight,0,1),t=progress*(.83+.17*progress),pos=mosesWindPoint157(origin,b,t);
   const forward=mosesWindPoint157(origin,b,Math.min(1,t+.015));
   const backwards=mosesWindPoint157(origin,b,Math.max(0,t-.015));
   const angle=Math.atan2(forward[1]-backwards[1],forward[0]-backwards[0]);
   paint(pos,angle,size*(.76+.36*Math.sin(t*1.85)),1);
   node.style.setProperty('--wake158',String(boundWind157(t*5,.08,1)));
   node.dataset.progress157=t.toFixed(3);
   if(t>=1){land();return}
  }
  p.frame=requestAnimationFrame(frame);
 }
 p.frame=requestAnimationFrame(frame);
 return true;
}

function burstMosesWind158(stage,foe,pace,later){
 const view=stage.getBoundingClientRect(),w=stage.clientWidth,h=stage.clientHeight;
 if(!view.width||!view.height||!foe)return;
 const art=foe.querySelector('svg.traveler,svg')||foe,r=art.getBoundingClientRect();
 const pt=typeof plantContactPoint127==='function'?plantContactPoint127(art,view,w,h):[(r.left+r.width*.5-view.left)*w/view.width,(r.top+r.height*.48-view.top)*h/view.height];
 const n=document.createElement('i');n.className='windImpact158';n.setAttribute('aria-hidden','true');
 n.style.cssText='left:'+pt[0]+'px;top:'+pt[1]+'px;--windMS:'+240/pace+'ms';
 stage.append(n);later(252,()=>n.remove());
}
