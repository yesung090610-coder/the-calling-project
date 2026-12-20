// Visual adapter for Eden's plant units only. Combat owns every contact,
// ailment, damage number and KO. No independent battle clock or enduring particle engine.
function brambleLash116(stage,source,target,pace,contactMS,key='vine'){
 if(!stage||!source||!target||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const box=stage.getBoundingClientRect(),rig=source.querySelector('.bramble116'),body=target.querySelector('svg.traveler')||target;
 if(!rig||!box.width||!box.height)return;
 const pt=(el,x,y,v)=>{const r=el.getBoundingClientRect();return [(r.left+r.width*x-v.left)*box.width/(v.width||box.width),(r.top+r.height*y-v.top)*box.height/(v.height||box.height)]};
 const heart=rig.querySelector('.pulse122'),tone=heart?.getAttribute?.('fill')&&rig.querySelector('stop[offset=".34"]')?.getAttribute('stop-color')
 const a=heart?pt(heart,.5,.5,box):pt(rig,.48,.68,box),b=pt(body,.5,.60,box),dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,dir=dx<0?-1:1;
 const form=Number(rig.dataset?.form)
 const rake=key==='thorn',half=Math.min(rake?45:38,Math.max(14,len*(rake?.30:.22))),edge=Math.max(1.8,Math.min(3.8,box.width*.0055));
 const canvas=document.createElement('canvas'),g=canvas.getContext('2d');if(!g)return;
 const d=Math.min(devicePixelRatio||1,2,Math.sqrt(900000/(box.width*box.height)));
 canvas.className='edenSkill93';canvas.dataset.bramble116='lash';canvas.setAttribute('aria-hidden','true');
 canvas.width=Math.round(box.width*d);canvas.height=Math.round(box.height*d);g.scale(d,d);stage.append(canvas);
 const root=rig.querySelector('.edenTendril84'),tail=Math.max(335,222*pace),cl=x=>Math.min(1,Math.max(0,x)),out=t=>1-(1-t)**3;
 root?.animate?.([{transform:'none'},{transform:'rotate('+(-dir*19)+'deg) scaleY(.88)',offset:contactMS*.46/(contactMS+tail)},{transform:'rotate('+(dir*19)+'deg) scaleY(1.03)',offset:contactMS/(contactMS+tail)},{transform:'rotate('+(-dir*4)+'deg)',offset:.82},{transform:'none'}],{duration:(contactMS+tail)/pace,easing:'ease-in-out'});
 const release=rake?.49:.39
 if(heart){
  heart.animate?.([{opacity:.25,scale:'.65'},{opacity:1,scale:'2.2',offset:release},{opacity:1,scale:'1.1',offset:.78},{opacity:.3,scale:'.75'}],{duration:contactMS/pace})
 }
 const hold=60*pace/tail;
 const history=[];
 root?.querySelectorAll('.brambleStem116').forEach((el,i)=>{
  el.style.transformOrigin='50% 85%';el.style.transformBox='view-box';
  el.animate?.([0,-6,4,-3,0].map(a=>({transform:'rotate('+a*(i%2?1:-1)+'deg)'})),{duration:contactMS*.55/pace,delay:i*7});
 });
 let start=performance.now(),land=null,landed=false,id,done=false;
 const end=()=>{done=true;cancelAnimationFrame(id);canvas.remove()};
 const seg=(x,y,u,v,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()};
 function frame(now){
  const age=land===null?null:(now-land)*pace/tail, q=age===null?null:landed?cl((age-hold)/(1-hold)):age, t=land===null?Math.min(.999,Math.max(0,(now-start)*pace/contactMS)):1;
  if(!stage.isConnected||body.isConnected===false||rig.isConnected===false||!canvas.isConnected||q!==null&&q>=1||q===null&&(now-start)*pace>contactMS+450){end();return}
  g.clearRect(0,0,box.width,box.height);g.save();g.lineJoin=g.lineCap='round';
  if(q===null){
   // A closing pair of ember-red arcs warns only the real target. No screen flash.
   const intensity=Math.sin(Math.PI*t)**.7,r=edge*(6.4-3.4*t);
   for(let i=0;i<2;i++){g.beginPath();g.strokeStyle='rgba(255,128,88,'+intensity*.9+')';g.lineWidth=edge*.65;g.arc(...b,r,Math.PI*(i+.12),Math.PI*(i+.85));g.stroke()}
  }
  // Both actors can still be returning from their authored moves. Track their
  // present positions through contact; thereafter retain the actual hit point.
  if(q===null||age===0){
   const view=stage.getBoundingClientRect(),from=heart?pt(heart,.5,.5,view):pt(rig,.48,.68,view),to=pt(body,.5,.60,view);
   a[0]=from[0];a[1]=from[1];b[0]=to[0];b[1]=to[1];
  }
  const vx=b[0]-a[0],vy=b[1]-a[1]
  const delay=release,extend=cl((t-delay)/(1-delay)),reach=q===null?(.075+extend**(rake?2.2:1.8)*.925):1-out(q),bend=q===null?.95-.75*extend: .20+q*.72;
  const pts=[];
  for(let j=0;j<=22;j++){
   const u=j/22,s=u*reach,curve=Math.sin(u*Math.PI)*Math.sin((rake?3.3:4.8)*u-6.1*t+(q||0)*4)*half*bend+Math.sin(Math.PI*s)*half*.23;
   pts.push([a[0]+vx*s-vy/len*curve,a[1]+vy*s+vx/len*curve]);
  }
  if((form===10||form===11||form===16)&&reach>.16){
   // Side barbs unfold behind the leading point, closing on the same target.
   for(const side of [-1,1]){
    const fork=form===11?7:form===16?12:15
    let prev=pts[fork]
    for(let j=fork+1;j<=22;j++){
     const v=(j-fork)/(22-fork),w=side*half*Math.sin(v*Math.PI)*reach*(form===11?.94:.58)
     const tip=[pts[j][0]-vy/len*w,pts[j][1]+vx/len*w]
     seg(...prev,...tip,'#281724',edge*1.75)
     seg(...prev,...tip,tone||'#efc563',edge*(1.24-.85*v))
     prev=tip
    }
   }
  }
  // Keep a short history in real milliseconds so the fast lash stays readable.
  while(history.length&&now-history[0].stamp>88)history.shift();
  if(q===null||landed)for(const {path,stamp} of history){
   g.globalAlpha=.34*(1-(now-stamp)/88);
   g.beginPath();g.moveTo(...path[0]);for(let i=1;i<path.length;i++)g.lineTo(...path[i]);
   g.strokeStyle=tone||(rake?'#ffbd62':'#a2ff79');g.lineWidth=edge*3;g.stroke()
  }
  if(q===null&&extend>.18){history.push({path:pts,stamp:now});if(history.length>4)history.shift()}
  g.globalAlpha=q===null?1:cl(1-Math.max(0,q-.65)/.35);
  for(const [col,k,shift] of [['#29271d',2.35,0],[rake?'#9a6143':'#846344',1.65,0],[rake?'#f1b278':'#d0ab75',.44,-.36]]){
   for(let j=1;j<pts.length;j++){const [x,y]=pts[j-1],[u,v]=pts[j],w=edge*(1.65-j/22*1.28);seg(x,y+w*shift,u,v+w*shift,col,w*k)}
  }
  if(reach>.2)for(let j=3;j<=20;j+=3){
   const [x,y]=pts[j],[u,v]=pts[j-1],ax=x-u,ay=y-v,n=Math.hypot(ax,ay)||1,k=edge*(2.6-j/24)*(j%2?1:-1);
   g.fillStyle=tone||'#dcb893';g.beginPath();g.moveTo(x,y);g.lineTo(x-ay/n*k-ax/n*2,y+ax/n*k-ay/n*2);g.lineTo(u,v);g.closePath();g.fill()
  }
  if(q!==null&&landed){
   const radius=edge*(2+13*out(age));
   g.globalAlpha=cl(1-age*1.65);
   g.beginPath();g.arc(...b,radius,0,Math.PI*2);g.strokeStyle=tone||(rake?'#ffb050':'#d9ff8e');g.lineWidth=edge*(1-age);g.stroke();
   for(let k=0;k<8;k++){
    const theta=k*.7854+.34,spoke=radius*(k%2?.78:1.45);
    seg(b[0],b[1],b[0]+spoke*Math.cos(theta),b[1]+spoke*Math.sin(theta),'#fff6be',edge*.54)
   }
   g.globalAlpha=cl(1-age);
   for(let k=0;k<6;k++){
    const angle=k*2.4,r=edge*(4+out(age)*(10+2*k));
    g.save();g.translate(b[0]+Math.cos(angle)*r,b[1]+Math.sin(angle)*r+age*age*edge*9);g.rotate(angle+age*5);
    g.fillStyle=k%2?'#c0e661':'#579942';g.beginPath();g.moveTo(-edge*2,0);g.quadraticCurveTo(0,-edge*2,edge*2,0);g.quadraticCurveTo(0,edge*2,-edge*2,0);g.fill();g.restore()
   }
   g.globalAlpha=cl(1-q*1.3);
   for(let j=0;j<7;j++){const ang=(j-3)*.48,rad=edge*(2+(j%3+3)*out(q)*2.45),x=b[0]+dir*Math.cos(ang)*rad,y=b[1]+Math.sin(ang)*rad+q*q*6;
    seg(x,y,x+dir*Math.cos(ang)*edge*(1-q)*2.2,y+Math.sin(ang)*edge*(1-q)*2.2,j%2?'#e7b783':'#b1bb79',edge*.7)}
  }
  g.restore();id=requestAnimationFrame(frame);
 }
 id=requestAnimationFrame(frame);try{edenSound95(key,'cast',pace)}catch{}
 return hit=>{if(done||land!==null)return;land=performance.now();landed=!!hit;cancelAnimationFrame(id);frame(land);
  if(!landed)return;
  try{edenSound95(key,'impact',pace)}catch{}
  const n=Math.min(13,Math.max(5,box.width*.015)),push='translate('+dir*n+'px,'+Math.max(-4,Math.min(4,dy/len*n))+'px) rotate('+dir*4+'deg)';
  body.animate?.([{transform:'none'},{transform:push,offset:.06},{transform:push,offset:hold},{transform:'rotate('+(-dir*1.8)+'deg)',offset:.69},{transform:'none'}],{duration:tail/pace,composite:'add',easing:'linear'})
 }
}
function brambleHit116(stage,unit,pace,down,attacker){
 const rig=unit.querySelector('.bramble116'),part=rig?.querySelector('.edenTendril84,.edenThistle84,.edenVine83,.edenSeed83');if(!part?.animate||rig.dataset.severed116)return;
 const flower=!!rig.querySelector('.edenThistle84,.edenSeed83');
 const dir=unit.getBoundingClientRect().left>(attacker?.getBoundingClientRect().left??0)?1:-1;
 const form=Number(rig.dataset.form)
 if(form){
  const glow=rig.querySelector('.pulse122')
  glow?.animate?.([{opacity:1,scale:'1.75'},{opacity:.2,scale:'.64',offset:.62},{opacity:down?0:.8,scale:down?'0':'1'}],{duration:(down?250:185)/pace,fill:down?'forwards':'none'})
  const root=rig.querySelector('.grow122')
  root?.animate?.([{filter:'brightness(1.8)'},{filter:'brightness(1)',offset:.32},{filter:down?'saturate(.12) brightness(.55)':'none'}],{duration:(down?385:200)/pace,fill:down?'forwards':'none'})
 }
 if(flower)petals119(rig,part,dir,down,pace);
 if(!down){
  const stems=part.querySelectorAll('.brambleStem116,.edenFlower84>g');
  stems.forEach((el,i)=>{el.style.transformOrigin='50% 82%';el.style.transformBox=flower?'fill-box':'view-box';
   const a=dir*((flower?7:9)+(i%3)*2)*(flower&&i%2?-1:1);
   el.animate([{transform:'none'},{transform:'rotate('+a+'deg) scaleY(.95)',offset:.25},{transform:'rotate('+(-a*.4)+'deg)',offset:.65},{transform:'none'}],{duration:230/pace,composite:'add',delay:i*11/pace,easing:'ease-out'})});
  part.animate([{transform:'none'},{transform:'rotate('+dir*5+'deg)',offset:.24},{transform:'none'}],{duration:270/pace});return;
 }
 rig.dataset.severed116='true';
 // Split the actual existing artwork along an irregular fracture. The root remains in place.
 const svg='http://www.w3.org/2000/svg',make=k=>document.createElementNS(svg,k),defs=rig.querySelector('defs'),id='vineCut116-'+unit.dataset.enemy;
 if(!flower){
  if(!stage.dataset.snap118||performance.now()-Number(stage.dataset.snap118)>110){
   stage.dataset.snap118=String(performance.now());
   try{edenSound95('stemBreak','impact',pace)}catch{}
  }
  for(let j=0;j<10;j++){
   const chip=make('path'),x=27+j*7,y=63+j%3,theta=j*2.4;
   chip.setAttribute('d',j%2?'M-5 0 Q0 -5 5 0 Q0 4 -5 0':'M-3 -1 L5 -2 L1 2 Z');
   chip.setAttribute('fill',(form===11?['#ff695b','#c74644','#ebab63']:form===10?['#ae65cf','#b5ed52','#704690']:['#a1d861','#ebc281','#629d47'])[j%3]);chip.setAttribute('transform','translate('+x+' '+y+')');
   const group=make('g');group.append(chip);rig.append(group);
   group.style.transformOrigin=x+'px '+y+'px';
   const dx=dir*8+Math.cos(theta)*23;
   const anim=group.animate([{transform:'none'},{transform:'translate('+dx*.65+'px,'+(-12-j*2)+'px) rotate(100deg)',opacity:1,offset:.44},{transform:'translate('+dx+'px,23px) rotate(260deg)',opacity:0}],{duration:410/pace,fill:'forwards'});
   anim.onfinish=()=>group.remove()
  }
 }
 const cut=flower?'0,71 18,68 33,74 46,68 61,73 73,67 91,73 105,68 120,72':'0,65 18,68 33,60 46,68 61,61 73,67 91,59 105,66 120,63';
 for(const [side,ends] of [['tip','120,-4 0,-4'],['stump','120,114 0,114']]){
  const clip=make('clipPath'),poly=make('polygon');clip.id=id+side;poly.setAttribute('points',cut+' '+ends);clip.append(poly);defs.append(clip)
 }
 const falling=make('g'),tip=part.cloneNode(true);tip.removeAttribute('class');tip.setAttribute('clip-path','url(#'+id+'tip)');
 if(form){
  // The stump keeps the source clip/filter definitions alive.
  tip.querySelector?.('defs')?.remove()
  tip.querySelector?.('.grow122')?.animate?.([{filter:'brightness(1.7)'},{filter:'brightness(1)',offset:.24},{filter:'saturate(.1) brightness(.5)'}],{duration:410/pace,fill:'forwards'})
 }
 if(flower)tip.querySelectorAll('.edenFlower84>g').forEach((el,i)=>el.animate([{transform:'none'},{transform:'rotate('+(i===0?-64:58)+'deg) scale(.55,.38)',filter:'saturate(.18)'}],{duration:210/pace,fill:'forwards',composite:'add'}));
 falling.append(tip);part.parentNode.append(falling);part.setAttribute('clip-path','url(#'+id+'stump)');
 falling.style.transformOrigin='50% 62%';falling.style.transformBox='view-box';
 falling.animate([{transform:'none',opacity:1},{transform:'translate('+dir*4+'px,-6px) rotate('+dir*9+'deg)',offset:.25,opacity:1},{transform:'translate('+dir*(flower?8:12)+'px,18px) rotate('+dir*(flower?25:33)+'deg)',opacity:0}],{duration:410/pace,easing:'ease-in',fill:'forwards'});
 part.animate([{transform:'scaleY(1)'},{transform:'scaleY(.89)',offset:.35},{transform:'scaleY(.94)'}],{duration:360/pace,fill:'forwards'});
}

// Visual bridge for the last plant of a wave. carry runs before setupFront44 replaces
// the old lineup; no new ward, HP, save or turn delay is introduced. IDs are scoped
// to the copy so this cannot affect the next wave's gradients.
function brambleCarry117(hits){
 if(typeof document==='undefined'||matchMedia('(prefers-reduced-motion:reduce)').matches)return [];
 const old=document.querySelector('.arena .duel');
 if(!old?.getBoundingClientRect)return [];
 const box=old.getBoundingClientRect();
 if(!box.width||!box.height)return [];
 return hits.filter(row=>row.down&&row.damage>0).flatMap(({k})=>{
  const el=old.querySelector('[data-enemy="'+k+'"] .bramble116');
  if(!el)return [];
  const a=el.getBoundingClientRect();
  if(!a.width||!a.height)return [];
  const art=el.cloneNode(true),ids=new Map();
  for(const e of art.querySelectorAll('[id]')){const next='outgoing117-'+k+'-'+e.id;ids.set(e.id,next);e.id=next}
  for(const e of art.querySelectorAll('[fill],[stroke],[filter],[clip-path]'))for(const name of ['fill','stroke','filter','clip-path']){
   const value=e.getAttribute(name),id=value?.startsWith('url(#')&&value.endsWith(')')?value.slice(5,-1):null;
   if(ids.has(id))e.setAttribute(name,'url(#'+ids.get(id)+')')
  }
  return [{k,art,x:(a.left-box.left)/box.width,y:(a.top-box.top)/box.height,w:a.width,h:a.height}]
 });
}
function brambleDepart117(stage,rows){
 const ghosts=new Map();
 for(const {k,art,x,y,w,h} of rows){
  const ghost=document.createElement('i');
  ghost.dataset.enemy=k;ghost.dataset.plantDepart117='true';ghost.setAttribute('aria-hidden','true');
  ghost.style.cssText='display:block;position:absolute;left:'+x*100+'%;top:'+y*100+'%;width:'+w+'px;height:'+h+'px;z-index:6;pointer-events:none';
  art.removeAttribute('role');art.removeAttribute('aria-label');
  art.style.cssText='display:block;width:100%;height:100%;overflow:visible';
  ghost.append(art);stage.append(ghost);ghosts.set(k,ghost)
 }
 return ghosts
}

// Loose petals live inside their original plant, including last-wave copies.
function petals119(rig,part,dir,down,pace){
 const form=Number(rig.dataset?.form)
 const centers={12:[[48,28]],13:[[47,28],[18,38],[21,69]],14:[[50,31],[28,66],[88,53]]}[form]||[[34,42],[89,37],[65,21]]
 const heads=part.querySelectorAll('.edenFlower84>g')
 if(down)heads.forEach((head,i)=>head.animate([{transform:'none'},{transform:'rotate('+(i===0?-58:52)+'deg) scale(.65,.42)',filter:'saturate(.23)'}],{duration:155/pace,fill:'forwards',composite:'add'}))
 for(let j=0;j<(down?14:4);j++){
  const el=document.createElementNS('http://www.w3.org/2000/svg','path')
  const [x,y]=centers[j%centers.length],dx=dir*(9+j%4*4)+Math.cos(j*2.4)*23
  el.setAttribute('d','M'+x+' '+y+'q-7 -4 -2 -10q9 3 2 10')
  el.setAttribute('fill',(form===14?['#ff755f','#c4355b','#68223d']:form===13?['#efa6ff','#af5cce','#c6ff78']:['#ffddff','#e878c3','#ad6aca'])[j%3])
  el.style.transformOrigin=x+'px '+y+'px';el.style.pointerEvents='none'
  rig.append(el)
  const anim=el.animate([{transform:'none'},{offset:.38,transform:'translate('+dx*.64+'px,'+(-9-j%5*4)+'px) rotate(95deg)',opacity:1},
   {transform:'translate('+dx+'px,'+(down?44:19)+'px) rotate('+(225+j*29)+'deg)',opacity:0}],{duration:(down?410:270)/pace,fill:'forwards'})
  anim.onfinish=()=>el.remove()
 }
}
