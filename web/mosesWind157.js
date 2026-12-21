// A single Eden 1-1 attack presentation owns launch and contact. It does not
// calculate damage or change meters. The existing act() runs when it lands.
const mosesFlights157=new WeakMap(),mosesRelease157=220;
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
 node.innerHTML=`<g fill="none" stroke-linecap="round">
  <g class="windWake158">
   <path stroke="#327f78" opacity=".48" stroke-width="6" d="M-76 3Q-38-22-12 5T8-9"/>
   <path stroke="#a9f8e2" stroke-width="3" d="M-83 5C-46-22-35 15-16 11S-15-13 2-16M-64 13C-28 3-32-22 0-18"/>
   <path stroke="#fcfff1" stroke-width="1.4" d="M-74 6C-39-15-30 26-10 11M-48-14Q-37-19-17-9M-91 0L-81-4"/>
   <g class="leaves159" fill="#d2e878" stroke="#568645"><path d="M-60-9q5-8 10-5q-4 6-10 5M-33 15q8-2 10 4q-7 1-10-4"/></g>
  </g>
  <g transform="scale(.69 1)">
   <g class="windTurn158">
    <path stroke="#357971" stroke-width="5" opacity=".65" d="M-19 8C-30-17 11-30 17-6M20 0C23 21-9 29-16 10"/>
    <path stroke="#ddfff5" stroke-width="3" d="M-20 8C-25-13 5-26 16-10M21 0C21 20-5 27-15 10"/>
    <path stroke="#92ffe9" stroke-width="2" d="M-13-3Q-5-20 10-9M13 4Q4 19-9 10"/>
    <path stroke="#fffde8" d="M-22-6Q-18-20-3-22M9 21Q19 19 24 6"/>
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
 const pace=fastMode?2:1,flight=boundWind157(400+Math.hypot(anchors[1][0]-anchors[0][0],anchors[1][1]-anchors[0][1])*.48,425,620);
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
  node.style.setProperty('--spin159',elapsed*.98+'deg');
  const points=mosesWindAnchor157(stage,actor,foe)||anchors;
  const [a,b]=points,size=boundWind157(stage.clientWidth/478,.62,1);
  if(elapsed<mosesRelease157){
   paint(a,Math.atan2(b[1]-a[1],b[0]-a[0]),(.22+.49*(elapsed/mosesRelease157)**2)*size,boundWind157((elapsed-74)/90,0,.87));
  }else{
   if(!origin){origin=a;node.dataset.phase157='flight';elapsed=mosesRelease157;}
   const progress=boundWind157((elapsed-mosesRelease157)/flight,0,1),t=progress*(.62+.38*progress),pos=mosesWindPoint157(origin,b,t);
   const forward=mosesWindPoint157(origin,b,Math.min(1,t+.015));
   const backwards=mosesWindPoint157(origin,b,Math.max(0,t-.015));
   const angle=Math.atan2(forward[1]-backwards[1],forward[0]-backwards[0]);
   paint(pos,angle,size*(.71+.45*Math.sin(t*1.85)),1);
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
