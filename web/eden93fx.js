// Layered, battlefield-space effects. HP, sound and the first impact frame share the contact event.
function edenSkillFx93(stage,source,targets,pattern,pace,at){
 if(!['bite','coil','fruit'].includes(pattern)||!stage||!source||!Number.isFinite(at)||at<=0||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const b=stage.getBoundingClientRect(),w=b.width,h=b.height,speed=pace===2?2:1;
 if(!w||!h)return;
 const clamp=(x,a=0,z=1)=>Math.min(z,Math.max(a,x)),ease=t=>1-(1-t)**3,lerp=(a,b,t)=>a+(b-a)*t;
 const point=(u,t)=>{const q=u.getBoundingClientRect();return [clamp(q.left-b.left+q.width*.5,14,w-14),clamp(q.top-b.top+q.height*t,24,h-13)]};
 const live=[...new Set(targets)].filter(u=>{if(!u||!stage.contains(u))return false;const q=u.getBoundingClientRect();return !u.hidden&&q.width>0&&q.height>0;});
 const marks=(pattern==='coil'?live:live.slice(0,1)).map(u=>point(u,pattern==='coil'?.86:pattern==='bite'?.82:.58));
 if(!marks.length)return;
 const coil=pattern==='coil',fruit=pattern==='fruit',size=clamp(w*.102,31,79),rgb=coil?'231,154,77':fruit?'213,151,250':'190,223,94',white=coil?'#fff0c9':fruit?'#fff1ff':'#f6ffd3';
 const rig=source.querySelector?.('.edenSerpentRig92'),art=rig?.getBoundingClientRect(),pic=art?.width>0&&art?.height>0;
 const newArt=rig?.classList?.contains("serpent122")
 const from=fruit&&stage.querySelector?.(".garden122")?[w*.624,h*.26]:pic&&fruit&&typeof apple121==='function'?apple121(art,b):pic?[clamp(art.left-b.left+art.width*(newArt?(coil?.51:.322):coil?.59:.275),14,w-14),clamp(art.top-b.top+art.height*(newArt?(coil?.944:.294):coil?.89:.429),24,h-13)]:point(source,coil?.83:.45);
 const to=marks[0],partyX=marks.reduce((a,p)=>a+p[0],0)/marks.length;
 let low=false;try{low=localStorage.getItem('sea66')==='low'}catch{}
 const canvas=document.createElement('canvas'),dpr=typeof arenaCanvasDpr170==='function'?arenaCanvasDpr170(w,h,1150000,low):Math.min(2,window.devicePixelRatio||1,Math.sqrt(1150000/(w*h)));
 canvas.className='edenSkill93';canvas.dataset.edenPattern93=pattern;canvas.setAttribute('aria-hidden','true');
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);stage.append(canvas);
 const g=canvas.getContext('2d');if(!g){canvas.remove();return;}
 g.scale(dpr,dpr);
 const color=(a)=>'rgba('+rgb+','+clamp(a)+')';
 const glow=(x,y,r,a,flat=1)=>{
  if(r<=0||a<=0)return;
  g.save();g.translate(x,y);g.scale(1,flat);
  const grad=g.createRadialGradient(0,0,0,0,0,r);grad.addColorStop(0,color(a));grad.addColorStop(.28,color(a*.62));grad.addColorStop(1,color(0));
  g.fillStyle=grad;g.fillRect(-r,-r,r*2,r*2);g.restore();
 };
 const path=(coords,stroke,width,fill)=>{
  g.beginPath();g.moveTo(...coords[0]);for(const a of coords.slice(1))g.lineTo(...a);
  if(fill){g.closePath();g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke()}
 };
 const ellipse=(x,y,rx,ry,a,th=1)=>{g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,Math.PI*2);g.lineWidth=th;g.strokeStyle=color(a);g.stroke();};
 const spark=(x,y,dx,dy,r,a,core=true)=>{
  if(a<=0)return;
  const inv=r/(Math.hypot(dx,dy)||1),ex=dx*inv,ey=dy*inv;
  path([[x-ex,y-ey],[x-ey*.27,y+ex*.27],[x+ex*.38,y+ey*.38],[x+ey*.27,y-ex*.27]],null,0,color(a));
  if(core){g.globalAlpha=a;path([[x-ex*.35,y-ey*.35],[x+ex*.25,y+ey*.25]],white,1);g.globalAlpha=1;}
 };
 const dust=(x,y,k,t)=>{
  const angle=k*2.399963,dist=size*(.30+(k%7)*.095)*ease(t)*(coil?1.37:1);
  const sx=x+Math.cos(angle)*dist, sy=y+Math.sin(angle)*dist*(coil?.31:.86)+(coil?8:18)*t*t;
  const fade=(1-t)**1.6;
  if(coil&&k%3!==0){
   const q=2+k%5;path([[sx-q,sy],[sx,sy-q*(1.3-t)],[sx+q,sy+1],[sx+q*.25,sy+q*.5]],color(fade*.78),.65,'rgba(93,55,28,'+fade*.93+')');
  }else spark(sx,sy,sx-x,sy-y,2+k%8,fade*.9,k%3!==0);
 };
 const route=(t)=>[lerp(from[0],to[0],t),lerp(from[1],to[1],t)-Math.sin(t*Math.PI)*size*(fruit?.79:.37)];
 function biteLead(t){
  const load=clamp(t/.55);
  glow(from[0],from[1],size*.63,.37*load*(1-clamp((t-.6)*2.5)));
  if(t<.37)return;
  const p=clamp((t-(cinematic?.79:.37))/(cinematic?.21:.63))**1.12;
  if(cinematic&&p<=0)return;
  for(const k of [1,-1]){
   const pts=Array.from({length:14},(_,i)=>{const u=clamp(p-i*.0175),a=route(u);return [a[0],a[1]+k*size*(.30*(1-u)+.03)];});
   for(let i=1;i<pts.length;i++)path([pts[i-1],pts[i]],color((1-i/15)*(cinematic?.33:.47)),Math.max(1,(1-i/15)*size*.18));
   const [x,y]=pts[0],d=from[0]>=to[0]?1:-1;
   path([[x+d*size*.22,y+k*size*.12],[x+d*size*.14,y-k*size*.075],[x-d*size*.15,y-k*size*.08],[x+d*size*.045,y+k*size*.045]],color(.83),1,white);
  }
 }
 function coilLead(t){
  const p=clamp((t-.12)/.88),x=lerp(from[0],partyX,p**1.45),spread=size*(.34+p*.69);
  for(let i=0;i<marks.length;i++){
   const m=marks[i],y=m[1],fx=lerp(from[0],m[0],p**1.45);
   ellipse(m[0],y,spread*.35,spread*.086,.20+p*.28,1+p);
   glow(fx,y,spread,.28+p*.26,.29);
   for(let j=0;j<6;j++){
    const a=(j*1.39+i)*Math.PI+t*6.2;
    spark(fx+Math.cos(a)*spread*.72,y+Math.sin(a)*spread*.13,partyX-from[0],(j%3-1)*20,2+j,.37+p*.36,false);
   }
  }
  const low=Math.max(...marks.map(m=>m[1]));
  glow(x,low+size*.05,spread*1.73,.43*p,.20);
 }
 function fruitLead(t){
  const p=clamp((t-.45)/.55),pos=route(p**1.43),x=pos[0],y=pos[1]-size*.34*(1-p)*ease(clamp(t*5));
  const r=size*(.18+.09*ease(clamp(t*3)));
  glow(x,y,r*4,.60);
  ellipse(x,y,r*(1.22+t),r*(1.22+t),.59,1.5);
  for(let i=0;i<11;i++){
   const a=i*.571+t*8,rx=r*(2.3-.9*p),ry=rx*.65;
   spark(x+Math.cos(a)*rx,y+Math.sin(a)*ry,-Math.sin(a),Math.cos(a),2+i%4,.62,false);
  }
  g.save();g.translate(x,y);g.rotate(-.16+t*.32);g.scale(r,r);
  const paint=g.createRadialGradient(-.36,-.49,.04,.13,.22,1.5);
  paint.addColorStop(0,'#fff4bc');paint.addColorStop(.21,'#ffa96d');paint.addColorStop(.59,'#b43c54');paint.addColorStop(1,'#391833');
  g.beginPath();g.moveTo(0,-.56);g.bezierCurveTo(-1.62,-1.42,-1.54,.73,-.50,1.07);g.quadraticCurveTo(0,1.28,.43,1.02);g.bezierCurveTo(1.5,.63,1.39,-1.45,0,-.56);
  g.fillStyle=paint;g.fill();g.lineWidth=.07;g.strokeStyle='#ffe09b';g.stroke();
  path([[0,-.54],[.04,-.97],[.35,-1.29]],'#d5c383',.12);
  path([[.12,-.92],[.51,-1.39],[1.0,-1.42],[.68,-1.02]],'#d9d88e',.05,'#636e52');
  g.restore();
 }
 function contactFrame(ms,end){
  const t=clamp(ms/end),a=(1-t)**1.45,v=ease(t);
  for(const [x,y] of marks){
   glow(x,y,size*(.57+v*.74),a*(coil?.79:.94),coil?.42:1);
   if(coil){
    ellipse(x,y,size*(.27+v*.79),size*(.07+v*.23),a*.84,2.6);
    ellipse(x,y,size*(.16+v*.72),size*(.045+v*.20),a*.56,1.1);
    for(let i=0;i<5;i++){
     const q=i-2,px=x+q*size*(.10+v*.08),height=size*(.14+(.52-(i%3)*.07)*v)*a;
     path([[px-size*.12,y+4],[px-size*.035,y-height*.58],[px+q*size*.14,y-height],[px+size*.15,y+2]],color(a*.57),.85,color(a*.24));
    }
   }else if(fruit){
    ellipse(x,y,size*(.23+v*.91),size*(.23+v*.91),a*.94,3.2);
    ellipse(x,y,size*(.17+v*.73),size*(.17+v*.73),a*.70,1.5);
    const z=size*(.34+v*.19),eye=[[-1,0],[-.62,-.37],[0,-.58],[.62,-.37],[1,0],[.62,.37],[0,.58],[-.62,.37],[-1,0]].map(([dx,dy])=>[x+z*dx,y+z*dy]);
    path(eye,color(a*.92),2,color(a*.22));
    g.globalAlpha=a;path([[x,y-z*.46],[x+z*.17,y],[x,y+z*.46],[x-z*.17,y]],null,0,white);g.globalAlpha=1;
   }else{
    for(const side of [-1,1]){
     const shift=side*size*(.16+v*.07),drop=size*(.37+v*.17);
     const claw=[[x+shift+side*size*.17,y-drop],[x+shift-side*size*.11,y-drop*.44],[x+shift,y+drop],[x+shift+side*size*.08,y+drop*.20]];
     g.globalAlpha=a;path(claw,color(.72),1.4,white);g.globalAlpha=1;
    }
    // Fresh venom travels away from the paired punctures before falling into droplets.
    if(cinematic){
     for(let k=0;k<14;k++){
      const dir=k%2?1:-1, side=(k%7)/6, fly=ease(t)*size, px=x+dir*(size*.12+fly*(.27+.67*side)),py=y-fly*(.61+side*.27)+t*t*size*1.05+(k%4)*2;
      const tail=dir*size*(.16+.17*side)*(1-t),r=(1.25+(k%5)*.46)*(1-.48*t);
      g.beginPath();g.moveTo(px-tail,py-t*size*.25);g.quadraticCurveTo(px-tail*.26,py-t*size*.12,px+r*dir,py);g.quadraticCurveTo(px,py+r*1.9,px-r*dir,py+r*.18);g.closePath();
      g.fillStyle='rgba(174,228,89,'+a*.88+')';g.fill();
      g.globalAlpha=a*.94;path([[px-r*.36,py],[px+r*.47,py+r*.28]],'#f2ffd3',.85);g.globalAlpha=1;
     }
    }else ellipse(x,y,size*(.19+v*.76),size*(.14+v*.38),a*.72,1.8);
   }
   const count=coil?14:fruit?29:23;
   for(let i=0;i<count;i++)dust(x,y,i,clamp(t*(1+(i%4)*.12)));
  }
 }
 const cinematic=typeof edenStage95==='function',end=cinematic?edenFilm95[pattern][1]:coil?680:fruit?770:530,start=performance.now();
 if(cinematic){
  if(fruit)stage.querySelector?.('.edenScene82')?.animate?.([
   {filter:'none'},{filter:'brightness(.67) saturate(.52) hue-rotate(9deg)',offset:.43},
   {filter:'brightness(.75) saturate(.66)',offset:at/(at+end)},{filter:'none'}
  ],{duration:(at+end)/speed});
  try{edenSound95(pattern,'cast',speed)}catch{}
 }
 const dusk=stage.classList?.contains("edenDusk96");
 const lash=cinematic&&pic?edenCineBody99(stage,source,rig,to,pattern):null;
 let contact=null,frame=0,finished=false;
 const close=()=>{if(finished)return;finished=true;cancelAnimationFrame(frame);lash?.close();canvas.remove();};
 const render=(now)=>{
  if(!stage.isConnected||!canvas.isConnected){close();return;}
  const elapsed=(now-start)*speed;g.clearRect(0,0,w,h);
  if(contact===null){
   if(elapsed>at+210){close();return;}
   const t=clamp(elapsed/at,0,.995);
   if(cinematic)edenStage95(g,w,h,from,marks,pattern,t,null,dusk);
   if(pattern==="bite"||!cinematic){if(!lash||fruit)(coil?coilLead:fruit?fruitLead:biteLead)(t);}
   lash?.show(t,null);
   if(rig?.classList?.contains("serpent122"))omen125(g,marks,pattern,t,dusk,size);
  }else{
   const age=(now-contact)*speed;
   if(age>=end){close();return;}
   if(cinematic)edenStage95(g,w,h,from,marks,pattern,1,clamp(age/end),dusk);
   if(!cinematic||pattern==="bite")contactFrame(age,end);
   lash?.show(1,clamp(age/end));
  }
  frame=requestAnimationFrame(render);
 };
 frame=requestAnimationFrame(render);
 return ()=>{
  if(finished||contact!==null||!stage.isConnected)return;
  contact=performance.now();cancelAnimationFrame(frame);render(contact);
  if(cinematic){
   edenImpactMotion95(stage,source,live,pattern,speed);
   try{edenSound95(pattern,'impact',speed)}catch{}
  }else if(typeof s!=='undefined'&&s.fx&&typeof noteHz==='function'){
   if(coil){noteHz(56,.34,.043);noteHz(84,.29,.025);}
   else if(fruit){noteHz(92,.40,.034);noteHz(139,.33,.025);noteHz(277,.25,.013);}
   else{noteHz(160,.13,.038);noteHz(109,.18,.021);}
  }
 };
}

// Narrowing brackets on affected units. Progress comes from the combat contact clock.
function omen125(g,marks,pattern,t,dusk,size){
 const ink=dusk?'#ff725a':pattern==='fruit'?'#efadff':pattern==='coil'?'#ffcb74':'#cbff80'
 for(const [x,y] of marks){
  const r=(.38+.38*(1-t)**2)*size
  g.save();g.translate(x,y);g.globalAlpha=Math.min(1,t*6)
  for(const side of [-1,1]){
   g.save();g.scale(side,1)
   g.beginPath()
   if(pattern==='bite'){
    g.moveTo(r,-r*.65);g.quadraticCurveTo(r*.36,-r*.7,r*.18,r*.2);g.lineTo(r*.58,-r*.33)
   }else if(pattern==='coil'){
    g.moveTo(r*1.35,0);g.lineTo(r*.79,-r*.27);g.lineTo(r,.08*r);g.lineTo(r*.65,.24*r)
   }else{
    g.moveTo(0,-r);g.quadraticCurveTo(r*1.3,-r*.32,0,r);g.quadraticCurveTo(r*.85,-r*.32,0,-r)
   }
   g.closePath();g.lineWidth=2;g.strokeStyle='#26142d';g.stroke();g.fillStyle=ink;g.fill();g.restore()
  }
  g.beginPath();g.arc(0,0,r*1.14,-Math.PI/2,Math.PI*(2*t-.5))
  g.lineWidth=1.7;g.strokeStyle=ink;g.stroke();g.restore()
 }
}
