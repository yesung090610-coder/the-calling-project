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
 const node=windCanvas175(),scope=battleScope105(f);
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
  node.spin175?.(elapsed,origin?boundWind157((elapsed-mosesRelease157)/flight,0,1):0)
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
   if(!origin){windSound175(pace,false);origin=a;node.dataset.phase157='flight';elapsed=mosesRelease157;}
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
 windSound175(pace,true)
 for(let i=0;i<9;i++){
  const shard=document.createElement('b'),angle=i*2.4,reach=24+(i%4)*8
  shard.style.transform='rotate('+angle+'rad)'
  shard.style.setProperty('--reach175',reach+'px')
  n.append(shard)
 }
 stage.append(n);later(252,()=>n.remove());
}
// Local coordinates follow the attack axis. Depth controls perspective,
// ribbon occlusion and the light caught by each turning leaf.
function windCanvas175(){
 const node=document.createElement?.('canvas')
 const g=node?.getContext?.('2d')
 if(!g)return mosesWindGraphic157()
 node.className='mosesWind157 vortex175'
 node.setAttribute('aria-hidden','true')
 node.width=360;node.height=232
 g.scale(2,2);g.translate(128,58)
 node.spin175=(ms,progress)=>drawWind175(g,ms,progress)
 return node
}
function drawWind175(g,ms,progress){
 const tau=Math.PI*2,spin=ms*.012,travel=Math.min(1,progress*4)
 const pressure=1-.21*boundWind157((progress-.83)/.17,0,1)
 const radius=22*pressure+1.2*Math.sin(spin*1.4)
 g.clearRect(-128,-58,180,116)
 function glow(x,y,r,color){
  const gradient=g.createRadialGradient(x,y,0,x,y,r)
  gradient.addColorStop(0,color);gradient.addColorStop(1,color.slice(0,7)+'00')
  g.fillStyle=gradient;g.fillRect(x-r,y-r,r*2,r*2)
 }
 function point(q,a,r){
  const z=Math.cos(a)*r,s=130/(130-z)
  return [(-q*94*travel+Math.cos(a)*r*.48)*s,
   (Math.sin(a)*r+q*6*Math.sin(spin*.66+q*5))*s,z]
 }
 // Keep a clear opening at the leading edge, even while the wake grows.
 const back=[],near=[]
 for(let i=0;i<6;i++){
  const rim=i>=3,steps=rim?24:42
  if(!rim&&!travel)continue
  const path=[]
  for(let j=0;j<=steps;j++){
   const k=j/steps,q=rim?0:k*(.78+i*.105)
   const angle=spin+i*tau/3-(rim?2.04+i*.032:5.1+i*.85)*k+.38*Math.sin(k*5+spin*.62+i)*k
   const r=radius*(rim?1.04+.07*Math.sin(3*angle+spin):(1-.68*q)*(1+.17*Math.sin(spin+i*3+k*6)))
   path.push(point(q,angle,r))
  }
  let segment=[],front
  for(let j=0;j<=steps;j++){
   const a=path[Math.max(0,j-1)],b=path[Math.min(steps,j+1)]
   const [x,y,z]=path[j],dx=b[0]-a[0],dy=b[1]-a[1],k=j/steps
   const width=Math.sin(k*Math.PI)**.68*(rim?4.4:5.3*(1-k*.66))*(.76+z/90)
   const n=width/(Math.hypot(dx,dy)||1)
   const v=[x,y,-dy*n,dx*n]
   if(j&&front!==(z>=0)){
    segment.push(v);(front?near:back).push([segment,rim])
    segment=[]
   }
   front=z>=0;segment.push(v)
  }
  if(segment.length>1)(front?near:back).push([segment,rim])
 }
 function ribbon([points,rim],lit){
  g.globalAlpha=(rim?1:travel)*(lit?.74:.47)
  for(const k of [1,.34]){
   g.beginPath()
   for(const [x,y,u,v] of points)g.lineTo(x+u*k,y+v*k)
   for(let i=points.length-1;i>=0;i--){
    const [x,y,u,v]=points[i];g.lineTo(x-u*k,y-v*k)
   }
   g.closePath()
   g.fillStyle=k===1?(lit?'#84f5e1':'#178899'):(lit?'#ffffed':'#c3ffff')
   g.fill()
  }
 }
 g.save();g.lineCap='round'
 if(travel){
  g.save();g.translate(-19,36);g.scale(1,.18);g.globalAlpha=travel
  glow(0,0,42,'#183f448c');g.restore()
 }
 for(const strip of back)ribbon(strip,false)
 g.globalAlpha=.8
 for(let i=0;i<3;i++){
  const a=spin+i*tau/3
  glow(11*Math.cos(a),radius*Math.sin(a),14,'#79ffe977')
 }
 if(travel){
  // Draw debris from below the wake into the spiral on staggered arcs.
  for(let i=0;i<19;i++){
   const k=(progress*1.39+i*.618)%1,angle=i*2.4+spin+k*4
   const [x,y,z]=point(.89-.74*k,angle,radius*(.42+k*.61))
   const pull=(1-k)**3,X=x-9*pull+11*Math.sin(i*9.1)*(1-k),Y=y*(1-pull)+(34+8*Math.sin(i*3.9))*pull+7*Math.cos(i*8.6)*(1-k)
   g.globalAlpha=Math.sin(k*Math.PI)*travel
   if(i%3){
    glow(X,Y,4.8,'#ffd68fc9');g.fillStyle='#ffedb3';g.fillRect(X,Y,1.6,1.2)
   }else{
    g.save();g.translate(X,Y);g.rotate(angle+.7)
    g.scale(1,.25+.75*Math.abs(Math.cos(angle)))
    g.fillStyle=z>0?'#d4e985':'#599962';g.strokeStyle='#365932';g.lineWidth=.65
    g.beginPath();g.moveTo(-5,0);g.quadraticCurveTo(0,-5,5,0);g.quadraticCurveTo(1,5,-5,0);g.fill();g.stroke()
    g.strokeStyle='#f2f6b9';g.beginPath();g.moveTo(-4,0);g.lineTo(4,0);g.stroke();g.restore()
   }
  }
 }
 for(const strip of near)ribbon(strip,true)
 for(let j=0;j<8;j++){
  const a=spin*(.74+j*.042)+j*2.4,r=radius*(j%2?.74:1.28)
  g.globalAlpha=.62;g.strokeStyle=j%3?'#b6ffed':'#fff9b5';g.lineWidth=.7+j%3*.26
  g.beginPath();g.ellipse(0,0,r*.49,r,.06*Math.sin(spin),a,a+.43+.37*(j%3));g.stroke()
 }
 g.restore()
}
function windSound175(pace,hit){
 if(typeof s==='undefined'||!s.fx||typeof noteHz!=='function')return
 try{
  noteHz(hit?105:285,.14/pace,.022)
  if(typeof audioBus==='undefined'||!audioBus)return
  const bus=audioBus,at=bus.currentTime,len=(hit?.19:.48)/pace
  const noise=bus.createBufferSource(),filter=bus.createBiquadFilter(),amp=bus.createGain()
  noise.buffer=bus.createBuffer(1,Math.ceil(bus.sampleRate*len),bus.sampleRate)
  const data=noise.buffer.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  filter.type='bandpass';filter.frequency.setValueAtTime(hit?2400:480,at)
  filter.frequency.exponentialRampToValueAtTime(hit?160:1740,at+len)
  amp.gain.setValueAtTime(.0001,at);amp.gain.linearRampToValueAtTime(hit?.15:.075,at+len*(hit?.05:.38))
  amp.gain.exponentialRampToValueAtTime(.0001,at+len)
  noise.connect(filter);filter.connect(amp);amp.connect(typeof battleSoundOut105==='function'?battleSoundOut105(bus):bus.destination);noise.start()
 }catch{}
}
