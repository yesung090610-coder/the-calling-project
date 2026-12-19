// Eden's three set-pieces share the same contact clock as the battle, not three copies of an impact ring.
const edenFilm95={bite:[680,560],coil:[1070,920],fruit:[1470,1030]};
function edenStage95(g,w,h,from,marks,p,shot,age){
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
 // Temptation takes the light out of Eden. Branch silhouettes converge into a luminous eye
 // and only the marked victim receives the closing, thread-wrapped afterimage.
 const gather=on?1:e(c(t/.55)),fade=on?(1-c(t*1.12)):gather;
 fog(w*.5,h*.51,w*.74,h*.88,[[0,rgba('44,12,52',fade*.09)],[.62,rgba('36,12,49',fade*.35)],[1,rgba('14,7,25',fade*.71)]]);
 const eyeX=mix(from[0],w*.51,gather*.85),eyeY=h*(.53-.068*gather),eyeWidth=w*(.12+gather*.29),eyeHeight=s*(.22+.31*gather);
 for(let k=0;k<15;k++){
  const side=k%2?1:-1,ri=rnd(k,1),ex=eyeX+eyeWidth*(ri-.5)*1.85,why=eyeY+side*eyeHeight*(.28+.48*Math.sin(ri*Math.PI));
  const pts=[[k%4<2?0:w,h*(.55+rnd(k,0)*.49)]];
  for(let j=1;j<5;j++){const u=j/5;pts.push([mix(pts[0][0],ex,u)+Math.sin(k+j*3)*w*.044*(1-u),mix(pts[0][1],why,u)+Math.cos(k+j)*s*.17]);}
  pts.push([ex,why]);
  for(let j=1;j<pts.length;j++){
   const start=pts[j-1],tip=pts[j],weight=(1-j/pts.length)**.87;
   ray([start,tip],rgba('29,10,39',fade*.82),.65+weight*(5+rnd(k,3)*5.5));
   ray([[start[0]+1,start[1]-1],[tip[0]+1,tip[1]-1]],rgba('167,100,187',fade*.31),.56+weight*.44);
   if(j>1&&j<pts.length-1){
    const sp=rnd(k*11+j,31)-.5;
    ray([tip,[tip[0]+s*sp*.7,tip[1]+side*s*.36],[tip[0]+s*sp*1.38,tip[1]+side*s*.61]],rgba('93,45,105',fade*.68),.76);
   }
  }
 }
 if(gather>.07){
  const q=on?c(t*2.6):c((t-.52)/.48),tw=eyeWidth*(1-q*.60),th=eyeHeight*(1-q*.73);
  const ex=mix(eyeX,w0,q*.84),ey=mix(eyeY,h0,q*.80);
  fog(ex,ey,tw*1.18,th*2.21,[[0,rgba('195,98,238',fade*.30)],[.41,rgba('153,77,202',fade*.18)],[1,rgba('27,9,35',0)]]);
  g.beginPath();g.moveTo(ex-tw,ey);g.bezierCurveTo(ex-tw*.47,ey-th*1.34,ex+tw*.47,ey-th*1.34,ex+tw,ey);
  g.bezierCurveTo(ex+tw*.47,ey+th*1.42,ex-tw*.47,ey+th*1.42,ex-tw,ey);
  g.fillStyle=rgba('46,16,53',fade*.65);g.fill();g.lineWidth=1.25+gather;g.strokeStyle=rgba('234,180,245',fade*.78);g.stroke();
  const iris=g.createRadialGradient(ex,ey,0,ex,ey,th*.88);
  iris.addColorStop(0,rgba('255,191,112',fade*.70));iris.addColorStop(.37,rgba('244,113,105',fade*.78));
  iris.addColorStop(.78,rgba('165,84,177',fade*.80));iris.addColorStop(1,rgba('71,27,106',fade*.88));
  g.beginPath();g.ellipse(ex,ey,th*.88,th*.94,0,0,Math.PI*2);g.fillStyle=iris;g.fill();
  for(let i=0;i<36;i++){
   const theta=i/36*Math.PI*2,cs=Math.cos(theta),sn=Math.sin(theta),d=.39+rnd(i,41)*.22;
   const xx=ex+cs*th,yy=ey+sn*th;
   ray([[ex+(xx-ex)*d,ey+(yy-ey)*d],[ex+(xx-ex)*.64+sn*th*.065,ey+(yy-ey)*.71],[ex+(xx-ex)*(.72+rnd(i,42)*.15),ey+(yy-ey)*.89]],rgba(i%3?'255,174,116':'74,28,101',fade*(.35+rnd(i,43)*.42)),.5+rnd(i,44)*.60);
  }
  arc(ex,ey,th*.90,th*.94,0,Math.PI*2,rgba('255,185,105',fade*.68),.85);
  ray([[ex,ey-th*.87],[ex+th*.18,ey-th*.19],[ex+th*.15,ey+th*.29],[ex,ey+th*.83],[ex-th*.13,ey+th*.28],[ex-th*.19,ey-th*.21]],rgba('255,194,124',fade*.83),1,rgba('29,10,41',fade*.95));
  fog(ex-th*.19,ey-th*.28,th*.31,th*.41,[[0,rgba('255,237,206',fade*.73)],[.28,rgba('255,186,134',fade*.22)],[1,rgba('255,175,134',0)]]);
  for(const side of [-1,1]){
   g.beginPath();g.moveTo(ex-tw*.84,ey+side*th*.36);
   g.quadraticCurveTo(ex,ey+side*th*1.88,ex+tw*.87,ey+side*th*.29);
   g.strokeStyle=rgba('177,104,201',fade*.28);g.lineWidth=1.1;g.stroke();
  }
 }
 if(on){
  for(let i=0;i<14;i++){
   const angle=i*2.399963+t*6.1, r=s*(.32+e(t)*1.12);
   const dx=Math.cos(angle)*r,dy=Math.sin(angle)*r*.62;
   ray([[w0-dx*.68,h0-dy*.80],[w0+dx*.27,h0+dy*.51],[w0+dx,h0+dy]],rgba(i%3?'204,135,248':'255,210,156',a*.73),1.1);
  }
 }
}

function edenImpactMotion95(stage,source,live,p,pace){
 const dir=source.getBoundingClientRect().left>=live[0].getBoundingClientRect().left?-1:1;
 // Bite buckles the knees, sweep lifts the formation, temptation pulls toward the serpent.
 const sweep=p==='coil',charm=p==='fruit';
 for(const [index,unit] of live.entries()){
  const art=unit.querySelector('svg.traveler,svg.commander56,svg.escort56,.artFX');
  const push=dir*(sweep?19:charm?-14:9),lift=sweep?-15-index%3*3:charm?-5:6;
  const pose=(offset,x,y,angle,light)=>({offset,translate:x+'px '+y+'px',rotate:angle*dir+'deg',filter:'brightness('+light+')'});
  art?.animate?.([pose(0,0,0,0,1),pose(.09,push*.35,lift*.45,charm?-2:5,1.8),
   pose(charm?.56:.28,push,lift,charm?-9:sweep?15:10,1.12),
   pose(.71,push*.39,sweep?5:2,-3,1),pose(1,0,0,0,1)],
   {duration:(sweep?590:charm?740:360)/pace,composite:'add'});
 }
 if(p==='coil')stage.animate?.([
  {translate:'0 0'},{translate:dir*7+'px 5px',offset:.14},{translate:-dir*3+'px -3px',offset:.32},
  {translate:dir*2+'px 1px',offset:.54},{translate:'0 0'}],{duration:335/pace,easing:'ease-out',composite:'add'});
}

let edenNoise95;
function edenSound95(p,phase,pace){
 if(!s.fx||!window.AudioContext)return;
 const bus=audioBus??=new AudioContext();
 if(bus.state==='suspended')bus.resume().catch(()=>{});
 const cast=phase==='cast',sweep=p==='coil',fruit=p==='fruit';
 const t=bus.currentTime, out=bus.createGain();
 out.gain.value=.58;out.connect(bus.destination);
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
 if(typeof plants101!=='undefined'&&plants101[p]){
  const flower=p==='rain'||p==='dart',snap=p==='thorn';
  if(cast){
   voice(true,flower?540:170,flower?3900:1450,.11,flower?.31:.22,0,.69);
   if(!flower)voice(false,125,58,.046,.16);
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
