// Eden's three set-pieces share the same contact clock as the battle, not three copies of an impact ring.
const edenFilm95={bite:[680,560],coil:[1070,920],fruit:[1470,1030]};
// Center of the apple above the neck, accounting for xMidYMid meet.
function apple121(rect,stage){
 const z=Math.min(rect.width/875,rect.height/1024)
 return [rect.left-stage.left+rect.width/2+(425-532.5)*z,rect.top-stage.top+rect.height/2+(170-512)*z]
}
function edenStage95(g,w,h,from,marks,p,shot,age,dusk=false){
 const c=x=>Math.max(0,Math.min(1,x)), mix=(a,b,t)=>a+(b-a)*t,e=x=>1-(1-c(x))**3;
 const rnd=(i,k)=>{const n=Math.sin(i*79.83+k*41.73)*43758.5453;return n-Math.floor(n);};
 const cx=marks.reduce((a,m)=>a+m[0]/marks.length,0),cy=marks.reduce((a,m)=>a+m[1]/marks.length,0);
 const dir=cx<=from[0]?-1:1,on=age!==null, t=on?age:shot,a=on?(1-c(t))**1.6:1;
 const s=Math.min(h*.22,w*.155),w0=marks[0][0],h0=marks[0][1], b=p==='bite', f=p==='fruit';
 const rgba=(r,alpha)=>'rgba('+r+','+c(alpha)+')';
 const ray=(pts,col,px,fill)=>{g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);if(fill){g.closePath();g.fillStyle=fill;g.fill();}if(col){g.strokeStyle=col;g.lineWidth=px;g.stroke();}};
 const fog=(x,y,rx,ry,stops)=>{if(rx<=0||ry<=0)return;
  g.save();g.translate(x,y);g.scale(rx,ry);
  const k=g.createRadialGradient(0,0,0,0,0,1);for(const [off,col] of stops)k.addColorStop(off,col);
  g.fillStyle=k;g.fillRect(-1,-1,2,2);g.restore();
 };
 const arc=(x,y,rx,ry,s0,s1,col,px)=>{
  g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,s0,s1);g.strokeStyle=col;g.lineWidth=px;g.stroke();
 };
 // Warnings share the same marks as damage. A canceled cast never starts a second clock.
 if(!on&&!f){
  const charge=c(t*4),fade=charge*(1-c((t-.77)/.23))
  for(const [x,y] of marks){
   const r=s*(b?.55-.28*e(t):.58)
   for(const side of [-1,1]){
    const ang=side===1?0:Math.PI
    arc(x,y,r,r*(b?.62:.26),ang-1.14,ang+1.14,rgba(b?'191,255,103':'255,184,91',fade),2)
    if(b){
     const u=x+side*r*.48,v=y-r*(1.22-.87*t)
     ray([[u-side*r*.19,v-r*.49],[u+side*r*.19,v-r*.5],[u,v]],rgba('57,61,24',fade),1,rgba('255,250,195',fade))
    }
   }
  }
 }
 if(!b&&!f&&on){
  for(const [x,y] of marks)for(let j=0;j<5;j++){
   const theta=j*1.257+.24,span=s*(.28+e(t*3)*.67)
   const fault=Array.from({length:6},(_,k)=>{
    const u=k/5,drift=(rnd(j*11+k,2)-.5)*.55
    return [x+Math.cos(theta+drift)*u*span,y+Math.sin(theta+drift)*u*span*.39]
   })
   ray(fault,rgba('40,21,18',a),s*.06)
   ray(fault,rgba(dusk?'255,84,44':'255,206,104',a),s*.019)
  }
 }
 // In the second phase the same thorn roots answer the sweep and temptation.
 if(dusk&&!b){
  for(const [n,[x,y]] of marks.entries()){
   const growth=on?1-e((t-.22)/.78):e((t-.61-n*.025)/.36);
   if(!growth)continue;
   const floor=y+s*(f?.62:.16);
   fog(x,floor,s*.83*growth,s*.17,[[0,rgba('239,132,63',a*.77)],[1,rgba('118,21,39',0)]]);
   for(const side of [-1,1]){
    let prev=[x+side*s*.64,floor];
    for(let i=1;i<=18;i++){
     const u=i/18*growth,r=s*(.082-.068*u);
     const pt=[x+side*s*(.64-.38*u+.13*Math.sin(7*u+t*2)),floor-s*u*(f?1.32:.82)];
     ray([prev,pt],rgba('43,17,36',a),r*2);
     ray([prev,pt],rgba('211,95,54',a),r*.58);
     if(i%4===0)ray([prev,[pt[0]-side*r*3,pt[1]-r*2],pt],null,0,rgba('255,177,96',a));
     prev=pt;
    }
   }
  }
 }
 if(b){
  // Long ink wash like the wake of a whip, anchored to where the head was, not a projectile from UI center.
  const prog=on?1:c((t-.77)/.23)**1.34, spread=on?a:e(c((t-.77)/.21));
  const pts=[];
  for(let i=0;i<=26;i++){
   const u=i/26*prog,x=mix(from[0],w0,u),y=mix(from[1],h0,u)-Math.sin(u*Math.PI)*s*.88+Math.sin(u*13.2)*s*.07;
   pts.push([x,y]);
  }
  g.save();g.lineCap='round';g.lineJoin='round';
  for(let i=1;i<pts.length;i++){
   const ratio=i/pts.length, span=s*(.47+.28*ratio)*spread*Math.sin(ratio*Math.PI*.91);
   ray([pts[i-1],pts[i]],rgba('16,24,13',spread*.53),Math.max(.1,span));
   ray([pts[i-1],pts[i]],rgba('162,198,86',ratio*spread*.42),Math.max(.1,span*.25));
  }
  if(on){
   for(const side of [-1,1]){
    const u=w0+side*s*.14
    fog(u,h0,s*.17,s*.23,[[0,rgba('28,60,17',a)],[.51,rgba('178,255,52',a)],[1,rgba('145,226,61',0)]])
    for(let j=0;j<5;j++){
     const theta=j*1.75,dist=s*(.16+.43*e(t*2.5)),px=u+side*dist*Math.abs(Math.cos(theta)),py=h0+dist*Math.sin(theta)+s*t*t*.58
     arc(px,py,s*(.025+.006*j),s*.047,0,Math.PI*2,rgba('204,255,95',a),1.7)
    }
   }
   const shock=e(c(t*3)),kick=1-c(t*2.7);
   fog(w0,h0,s*(.4+shock*1.58),s*(.45+shock*.63),[[0,rgba('252,255,215',kick*.59)],[.32,rgba('172,225,89',a*.35)],[1,rgba('91,139,37',0)]]);
   for(let k=0;k<9;k++){
    const v=k/8-.5, sx=w0+dir*s*(.27+shock*.86),sy=h0+v*s*(.6+shock*1.3);
    ray([[w0-dir*s*.12,h0+v*s*.31],[sx,sy]],rgba(k%2?'244,255,200':'186,238,91',kick*.86),.7+k%3*.46);
   }
  }
  g.restore();return;
 }
 if(!f){
  // An actual moving earthen cross-section: fault, exposed stone faces, airborne turf and layered dust.
  const tele=on?1:e(c((t-.61)/.35));
  // Start with ground buckling under the actual tail, then push that mass across the field.
  const lift=on?1:c((t-.72)/.28), blow=on?e(c(t*2.2)):lift*.34, dust=on?a:lift*.34;
  if(lift>0){
   const [ox,oy]=from, reach=s*(.38+blow*1.25);
   fog(ox,oy+3,reach*1.33,s*(.13+blow*.35),[[0,rgba('226,157,91',dust*.82)],[.38,rgba('172,104,66',dust*.53)],[1,rgba('100,57,31',0)]]);
   for(let k=0;k<15;k++){
    const x=ox+dir*reach*(.12+rnd(k,20))+(rnd(k,17)-.6)*s*.27;
    const y=oy+(rnd(k,14)-.5)*s*.20-s*(.15+rnd(k,12)*.42)*Math.sin(blow*2.7);
    const q=(2+rnd(k,23)*6)*(1-blow*.55);
    ray([[x-q,y],[x-q*.38,y-q*.7],[x+q*.54,y-q*.34],[x+q*.84,y+q*.28],[x-q*.13,y+q*.49]],rgba('244,180,112',dust*.69),.66,rgba('105,61,37',dust*.91));
   }
  }
  const travel=on?1+c(t*2.45)*.49:c((t-.74)/.26)**1.34;
  const hem=h*.44,base=h*.91, wallX=y=>mix(from[0],cx,travel)+dir*((base-y)*.32+s*.11*Math.sin(y/h*11));
  const row=y=>from[0]+dir*(Math.abs(cx-from[0])+w*.13)+(base-y)*dir*.32;
  const shadow=g.createLinearGradient(0,hem,0,h);
  shadow.addColorStop(0,'rgba(28,18,10,0)');shadow.addColorStop(.48,rgba('67,38,17',tele*a*.16));shadow.addColorStop(1,rgba('34,20,12',tele*a*.72));
  g.fillStyle=shadow;g.fillRect(0,hem,w,h-hem);
  if(tele>0){
   const grow=c(tele*(on?1.2:1));
   for(let j=0;j<7;j++){
    const y=mix(hem+h*.12,base,j/6),startX=from[0]+(rnd(j,6)-.5)*s*.35, length=Math.abs(row(y)-from[0])*grow;
    const lp=[[startX,y]];
    for(let k=1;k<=20;k++){const u=k/20,shape=(Math.sin(k*.71+j*3.31)*.092+Math.sin(k*2.2+j*2.3)*.026+(rnd(j*29+k,2)-.5)*.074)*s;lp.push([startX+dir*length*u,y+shape]);}
    ray(lp,rgba('43,24,14',a*grow*.69),.65+j*.21);
    ray(lp.map(([x,y])=>[x,y+1.4]),rgba('247,159,69',a*grow*(on?.44:.27)),.55+j*.08);
   }
  }
  if(travel>0){
   const energy=on?Math.max(.2,a):e(c(travel*3)), shade=on?a:c(travel*2.8);
   for(let j=0;j<10;j++){
    const y=mix(hem+h*.055,base+h*.10,j/9),x=wallX(y),depth=j/9;
    const height=s*(.29+depth*.72+rnd(j,2)*.25)*energy;
    const span=s*(.28+depth*.38+rnd(j,3)*.35);
    const lip=x-dir*span*.19,lipY=y-height;
    fog(x-dir*span*.25,y-height*.18,span*1.92,Math.max(1,height*.83),[[0,rgba('210,128,65',shade*.54)],[.29,rgba('164,96,48',shade*.42)],[1,rgba('90,48,22',0)]]);
    const rim=(v,z)=>[lip+dir*span*v,y-height*z],r=rnd(j,11);
    const silhouette=[rim(-.78,.04),rim(-.66,.34),rim(-.48,.51),rim(-.45,.66+r*.09),rim(-.21,.79),rim(-.12,.91),rim(.05,1),rim(.20,.86+r*.09),rim(.32,.84),rim(.40,.56),rim(.60,.42),rim(.61,.19),rim(.83,-.06)];
    const clay=g.createLinearGradient(lip,y-height,lip,y+8);
    clay.addColorStop(0,rgba(j%2?'197,136,84':'219,162,99',shade*.92));
    clay.addColorStop(.33,rgba(j%2?'150,89,53':'167,108,66',shade*.94));
    clay.addColorStop(1,rgba('76,40,25',shade*.86));
    ray(silhouette,rgba('106,61,35',shade*.78),.77,clay);
    const shoulder=[rim(-.45,.66+r*.09),rim(-.21,.79),rim(-.12,.91),rim(.05,1),rim(.20,.86+r*.09),rim(.32,.84),rim(.24,.56),rim(.10,.68),rim(-.13,.51),rim(-.29,.56)];
    ray(shoulder,rgba('250,205,148',shade*.62),.72,rgba('216,157,97',shade*.43));
    for(let l=0;l<7;l++){
     const v=.66-l*.083, indent=rnd(j*11+l,12)*.21;
     ray([rim(-.45+indent,v-.08),rim(-.25+indent,v),rim(-.11+indent,v-.031),rim(.107+indent,v+.042),rim(.31+indent,v+.022),rim(.47+indent,v+.071)],
      rgba(l%2?'247,182,108':'65,31,20',shade*(l%2?.25:.47)),.62+rnd(j*13+l,12)*1.55);
    }
    for(let l=0;l<21;l++){
     const z=.13+rnd(j*31+l,17)*.49,u=(rnd(j*41+l,21)-.5)*.79,[xx,yy]=rim(u,z);
     const grain=.4+rnd(j*23+l,3)*2.75;
     g.fillStyle=rgba(l%2?'235,178,120':'78,40,24',shade*(.24+rnd(j*27+l,3)*.35));
     g.fillRect(xx,yy,grain,grain*.46);
    }
    // Near-face curls break the solid silhouette into dust; they roll forward in depth.
    for(let k=0;k<3;k++){
     const dd=(.33+k*.21+rnd(j*3+k,23)*.16), swerve=rnd(j*8+k,11)-.5;
     fog(x+dir*span*(.02+dd*.25+k*.13),y-height*(.22+swerve*.53),span*(.57+dd*.38),height*(.46+dd*.31),
       [[0,rgba(k%2?'250,188,122':'188,107,55',shade*(.18+k*.045))],[.47,rgba('183,112,68',shade*(.17+k*.015))],[1,rgba('150,81,42',0)]]);
    }
   }
   for(let k=0;k<84;k++){
    const dep=rnd(k,2),y0=mix(hem,base,dep),jump=on?e(c(t*1.4)):travel;
    const dd=(.14+dep*.86)*s, x=wallX(y0)+dir*(rnd(k,3)*2-1)*dd*(.4+jump*.75);
    const y=y0-(.1+rnd(k,5))*dd*(Math.sin(jump*Math.PI*.87))+(on?jump*jump*h*.13:0);
    const q=(1+rnd(k,7)*8)*(dep*.73+.27),turn=(rnd(k,9)-.5)*q;
    ray([[x-q,y],[x+turn,y-q*.65],[x+q*.83,y+q*.16],[x+turn*.7,y+q*.46]],rgba(k%3?'230,157,89':'80,46,27',shade*.68),.7,rgba(k%3?'119,71,39':'196,123,70',shade*.79));
   }
  }
  if(on)for(const [x,y] of marks)fog(x,y,s*(.73+e(t)*1.47),s*(.35+e(t)*.33),[[0,rgba('255,219,163',a*.66)],[.4,rgba('197,112,54',a*.48)],[1,rgba('140,69,24',0)]]);
  return;
 }
 // Enchantment winds around the victim before the threads recoil into the serpent.
 const time=on?1+t*.7:t, power=e(time*4)*a, reach=e((time-.12)/.78);
 const gold='255,214,131',rose='249,74,116',wine='109,20,68';
 const stream=(u,j)=>{
  const wave=Math.sin(u*Math.PI);
  return [mix(from[0],w0,u),mix(from[1],h0,u)+s*wave*(.32*Math.sin(u*8-time*6+j*2)-.55)];
 };
 fog(...from,s*.69,s*.54,[[0,rgba(gold,power)],[.22,rgba(rose,.55*power)],[1,rgba(wine,0)]]);
 for(let j=0;j<3;j++){
  const line=[],edge=[];
  for(let i=0;i<=40;i++){
   const u=reach*(on?1-e(t):1)*i/40,[x,y]=stream(u,j);
   line.push([x,y]);edge.unshift([x,y+s*.09*Math.sin(i*Math.PI/40)*Math.sin(u*9-time*8+j)]);
  }
  ray(line.concat(edge),null,0,rgba(j?rose:wine,power*.56));
  ray(line,rgba(j===1?gold:rose,.9*power),s*(j===1?.022:.013));
  const [x,y]=line[40];
  fog(x,y,s*.18,s*.18,[[0,rgba(gold,power)],[1,rgba(rose,0)]]);
 }
 // A single fruit travels with the ribbons, then fractures into their petals.
 const [fx,fy]=stream(on?1:reach,1),size=s*.235*power*(on?1-e(t*3):1)
 if(size>.1){
  g.save();g.translate(fx,fy);g.scale(size,size);g.rotate(-.26+.45*Math.sin(shot*6))
  const skin=g.createRadialGradient(-.42,-.49,.08,0,0,1.15)
  skin.addColorStop(0,'#fff5b1');skin.addColorStop(.29,'#ff6442');skin.addColorStop(.72,'#c71938');skin.addColorStop(1,'#4b0825')
  g.beginPath();g.moveTo(0,-.7)
  for(const j of [1,-1]){
   if(j===1)g.bezierCurveTo(1.45,-1.42,1.1,1.19,0,.86)
   else g.bezierCurveTo(-1.1,1.19,-1.45,-1.42,0,-.7)
  }
  g.fillStyle=skin;g.fill();g.strokeStyle='#ffda8e';g.lineWidth=.08;g.stroke()
  ray([[0,-.62],[.18,-1.25]],'#50251d',.13)
  ray([[.06,-.83],[-.65,-1.38],[-.12,-1.32]],'#ffdc74',.05,'#84933b')
  g.restore()
 }
 const bind=e((time-.52)/.48), glow=power*bind;
 fog(w0,h0,s,s*1.2,[[0,rgba(gold,glow*(on?.95*(1-e(t*3)):.15))],[.4,rgba(rose,.31*glow)],[1,rgba(wine,0)]]);
 for(let j=0;j<2;j++){
  const strand=[];
  for(let i=0;i<=70;i++){
   const u=i/70*bind,angle=u*11+time*6+j*Math.PI;
   const r=s*(.65-.31*bind+(on?e(t)*.54:0));
   strand.push([w0+r*Math.cos(angle),h0+s*(.55-u*1.21)+r*.28*Math.sin(angle)]);
  }
  ray(strand,rgba(wine,.52*glow),s*.055);
  ray(strand,rgba(j?gold:rose,glow),s*.022);
 }
 for(let i=0;i<24;i++){
  const theta=i*2.4+time*5,r=s*(.32+rnd(i,1)*.48)*(on?1+e(t):1);
  const x=w0+Math.cos(theta)*r,y=h0+Math.sin(theta)*r*.8+s*(rnd(i,2)-.5-t*.2);
  const k=s*(.04+.08*rnd(i,3));
  g.save();g.translate(x,y);g.rotate(theta+.7);
  g.beginPath();g.moveTo(-k,0);g.bezierCurveTo(-k,-k*.7,k,-k*.5,k,0);
  g.bezierCurveTo(k*.3,k*.1,0,k,-k,0);
  g.fillStyle=rgba(i%4?rose:gold,glow);g.fill();g.restore();
 }
}

function edenImpactMotion95(stage,source,live,p,pace){
 const dir=source.getBoundingClientRect().left>=live[0].getBoundingClientRect().left?-1:1;
 const sweep=p==='coil',charm=p==='fruit',dark=stage.classList?.contains('edenDusk96');
 const width=stage.clientWidth||600,unitScale=Math.min(1,width/530);
 for(const [index,unit] of live.entries()){
  const art=unit.querySelector('svg.traveler,svg.commander56,svg.escort56,.artFX');
  const pose=(offset,x,y,angle,sy,light)=>({offset,translate:dir*x*unitScale+'px '+y*unitScale+'px',rotate:angle*dir+'deg',scale:(2-sy)+' '+sy,filter:'brightness('+light+')'});
  const rest=t=>pose(t,0,0,0,1,1);
  const keys=sweep?[rest(0),pose(.07,4,4,7,.87,1.7),pose(.15,4,4,7,.87,1.55),
   pose(.38,21,-20-index%3*4,19,1.05,1.1),pose(.52,26,-17,16,1,1),pose(.71,19,5,-6,.83,1),pose(.83,8,-3,-4,1.04,1),rest(1)]:
   charm?[rest(0),pose(.16,-5,-4,-5,1.03,1.22),pose(.48,-22,-11,-12,1.08,1.33),pose(.61,-23,-10,-11,1.06,1.18),
   pose(.78,-9,4,4,.91,1),rest(1)]:
   [rest(0),pose(.07,9,4,11,.89,1.8),pose(.22,9,4,11,.89,1.6),pose(.38,15,7,14,.82,1.09),pose(.7,-2,-2,-5,1.04,1),rest(1)];
  art?.animate?.(keys,{duration:(sweep?680:charm?865:445)/pace,delay:(sweep?Math.min(index*27,108):0)/pace});
 }
 // Hold the contact pose without suspending the combat clock or the HUD.
 const zoom=(dark?1.09:1.065)-(sweep?.025:0);
 const cam=(offset,k,x,y)=>({offset,scale:k,translate:dir*x+'% '+y+'%'});
 stage.animate?.([cam(0,1,0,0),cam(charm?.36:.08,zoom,-1,-.45),cam(charm?.52:.21,zoom,-1,-.45),
  cam(charm?.71:.29,zoom-.012,charm?-.65:.65,sweep?1:.3),cam(charm?.84:.43,1.03,-.47,-.25),cam(1,1,0,0)],
  {duration:(charm?900:sweep?590:460)/pace});
}

let edenNoise95;
function edenSound95(p,phase,pace){
 if(!s.fx||!window.AudioContext)return;
 const bus=audioBus??=new AudioContext();
 if(bus.state==='suspended')bus.resume().catch(()=>{});
 const cast=phase==='cast',sweep=p==='coil',fruit=p==='fruit';
 const t=bus.currentTime, out=bus.createGain();
 out.gain.value=.58;out.connect(typeof battleSoundOut105==='function'?battleSoundOut105(bus):bus.destination);
 const base=sweep?46:fruit?106:132;
 if(!edenNoise95){
  edenNoise95=bus.createBuffer(1,Math.ceil(bus.sampleRate*1.5),bus.sampleRate);
  const d=edenNoise95.getChannelData(0);let acc=0;
  for(let i=0;i<d.length;i++){acc=.24*acc+.76*(Math.random()*2-1);d[i]=acc;}
 }
 let last=0;
 function voice(noise,from,to,gain,len,offset=0,attack=.07){
  const delay=offset/pace,duration=len/pace,at=t+delay;
  const src=noise?bus.createBufferSource():bus.createOscillator(), amp=bus.createGain();
  let filter=src;
  if(noise){src.buffer=edenNoise95;filter=bus.createBiquadFilter();filter.type=sweep?'lowpass':'bandpass';filter.Q.value=fruit?1.25:.72;src.connect(filter);}
  else src.type=fruit?'sine':'triangle';
  filter.frequency.setValueAtTime(from,at);filter.frequency.exponentialRampToValueAtTime(to,at+duration);
  amp.gain.setValueAtTime(.0001,at);amp.gain.linearRampToValueAtTime(gain,at+duration*attack);amp.gain.exponentialRampToValueAtTime(.0001,at+duration);
  filter.connect(amp);amp.connect(out);src.start(at);src.stop(at+duration+.008);
  last=Math.max(last,delay+duration);
 }
 if(p==='stemBreak'){
  voice(true,3900,420,.14,.12,0,.015);
  voice(false,241,71,.091,.15,.018,.024);
  voice(true,2180,620,.085,.21,.079,.025);
 }else if(p==='rupture'){
  voice(false,106,39,.13,.94,0,.31);
  voice(true,270,1740,.16,.99,.19,.48);
  voice(false,73,31,.17,.78,.74);
  for(let i=0;i<4;i++)voice(true,1300+i*350,120,.14,.28,.65+i*.106);
 }else if(typeof plants101!=='undefined'&&plants101[p]){
  const flower=p==='rain'||p==='dart',snap=p==='thorn';
  if(cast){
   voice(true,flower?540:170,flower?3900:1450,.11,flower?.31:.22,0,.69);
   if(!flower){voice(false,125,58,.046,.16);voice(true,680,4900,.108,.165,snap?.255:.33,.76)}
   if(p==='rain')for(let j=0;j<3;j++)voice(true,4200,1100,.055,.26,.28+j*.07);
  }else{
   voice(true,flower?5100:2600,flower?620:160,.21,snap?.14:.24);
   voice(false,snap?189:120,45,.115,.21);
   if(p==='vine')voice(true,710,240,.095,.22,.08);
   if(p==='rain')for(let j=1;j<=3;j++)voice(true,3600,510,.12,.15,j*.045);
  }
 }else if(cast){
  if(sweep){voice(true,110,430,.13,.92,0,.56);voice(false,45,73,.042,.85,0,.49);}
  else if(fruit){voice(true,192,1170,.083,1.23,0,.63);voice(false,252,348,.065,1.21,.05,.64);voice(false,378,462,.035,.95,.20,.60);}
  else voice(true,640,4800,.085,.42,.16,.75);
 }else{
  voice(false,base*1.9,base,.15,sweep?.54:fruit?.68:.23);
  voice(true,sweep?1400:fruit?2860:4400,sweep?260:fruit?638:980,sweep?.20:.14,sweep?.66:fruit?.51:.19);
  if(sweep){voice(false,94,31,.103,.61,.068);voice(true,440,115,.075,.50,.13,.29);}
  if(fruit){voice(false,460,216,.060,.58,.033);voice(false,662,313,.039,.48,.087);}
 }
 setTimeout(()=>out.disconnect(),(last+.06)*1000);
}

function edenReplayControls95(f){
 if(exhibition56?.[0]==='82'&&edenV84(f)&&edenSwarm83(f)&&f.hp&&f.enemy){
  return '<aside class="edenReplay95"><small>식물 공격 미리보기 · 피해 없음</small>'+
   Object.entries(plants101).map(([key,[name]])=>`<button type="button" onclick="plantPreview101('${key}')">${name}</button>`).join('')+'</aside>';
 }
 if(exhibition56?.[0]!=='82'||!edenKit93(f)||!f.enemy||!f.hp)return '';
 return '<aside class="edenReplay95" aria-label="보스 공격 연출 재생"><small>공격 바로 보기 · 저장 안 됨</small>'+
  Object.entries({enter:{name:'에덴의 뱀 등장'},...edenSkills93,phase:{name:'깊어지는 유혹'}}).map(([key,skill])=>'<button type="button" onclick="edenReplay95(\''+key+'\')">'+skill.name+' 재생</button>').join('')+'</aside>';
}
function edenReplay95(key){
 if(exhibition56?.[0]!=='82'||(key!=='phase'&&key!=='enter'&&!Object.hasOwn(edenFilm95,key))||document.querySelector('.arena[aria-busy="true"]'))return;
 const j=journey(),f=j.fight;if(!f||!edenKit93(f)||!f.hp||!f.enemy)return;
 if(key==='enter'){edenLife93(document.querySelector('.edenSerpentRig92'),'enter',fastMode?2:1);return;}
 autoTarget=null;autoEnabled38=false;selected43=null;manualAim38=null;
 f.turn=key==='coil'?2:0;f.front44.start=0;f.enemy=key==='phase'?Math.floor(f.max/2)+1:f.max;f.field.mark=0;
 f.field.escorts.fill(0);f.queue=[];f.used=[];f.meters={};f.casts={};f.edenGauge93=key==='fruit'?5:0;
 for(const i of j.party)f.field.hp[i]=unitMax(i);
 f.hp=teamHP25(f);
 delete f.summary;delete f.edenGaze84;delete f.edenBleed93;delete f.edenVenom96;delete f.fx35;delete f.ail46;delete f.phaseTurn35;
 delete f.stun;delete f.silence;delete f.bleed;
 const actor=order26(f)[0];if(actor!=null)act(actor);
}
