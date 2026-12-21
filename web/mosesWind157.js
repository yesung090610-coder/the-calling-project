// A single Eden 1-1 attack presentation owns launch and contact. It does not
// calculate damage or change meters. The existing act() runs when it lands.
const mosesFlights157=new WeakMap(),mosesRelease157=220;
const boundWind157=(x,l,h)=>Math.min(h,Math.max(l,x));
function mosesWindEligible157(f){
 return f?.mode==='story'&&f.chapter===0&&f.edenStage106===1;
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
 node.setAttribute('viewBox','-63 -23 77 46');
 node.setAttribute('focusable','false');
 node.innerHTML='<path fill="none" stroke="#1d5450" stroke-opacity=".76" stroke-width="9" stroke-linecap="round" d="M-60 10C-42 23-38-20-24-15S-10 1 0 0"/><path fill="none" stroke="#a9ead3" stroke-width="6" stroke-linecap="round" d="M-57 10C-42 18-39-19-24-14S-10 1 0 0"/><path fill="none" stroke="#f3fff0" stroke-width="2.4" stroke-linecap="round" d="M-55 8C-41 15-38-18-24-13S-9 0 3-1"/><path fill="none" stroke="#c3ffe0" stroke-width="1.6" stroke-opacity=".72" stroke-linecap="round" d="M-60 5Q-43 8-41-4M-31-19Q-17-18-15-9M-25-4Q-18 4-10 5"/><path fill="#ecfff2" stroke="#377c68" stroke-width="1.4" d="M-9 0Q-3-7 6-4L11-.2 6 3Q-2 6-9 1Z"/><circle cx="3" cy="-2.1" r="1.3" fill="#397d6a"/>';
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
  node.style.transform='translate('+point[0].toFixed(2)+'px,'+point[1].toFixed(2)+'px) rotate('+angle.toFixed(3)+'rad) scale('+size.toFixed(3)+') translate(-81.82%,-50%)';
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
  const points=mosesWindAnchor157(stage,actor,foe)||anchors;
  const [a,b]=points,size=boundWind157(stage.clientWidth/478,.62,1);
  if(elapsed<mosesRelease157){
   paint(a,Math.atan2(b[1]-a[1],b[0]-a[0]),.25*size,boundWind157((elapsed-74)/90,0,.87));
  }else{
   if(!origin){origin=a;node.dataset.phase157='flight';elapsed=mosesRelease157;}
   const t=boundWind157((elapsed-mosesRelease157)/flight,0,1),pos=mosesWindPoint157(origin,b,t);
   const forward=mosesWindPoint157(origin,b,Math.min(1,t+.015));
   const backwards=mosesWindPoint157(origin,b,Math.max(0,t-.015));
   const angle=Math.atan2(forward[1]-backwards[1],forward[0]-backwards[0]);
   paint(pos,angle,size*(.67+.33*boundWind157(t*8,0,1)),1);
   node.dataset.progress157=t.toFixed(3);
   if(t>=1){land();return}
  }
  p.frame=requestAnimationFrame(frame);
 }
 p.frame=requestAnimationFrame(frame);
 return true;
}
