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
// Map presentation time to the baked rig. Only slow the hidden prop
// window, keeping release, floor, bite, pickup and sound on the same clock.
function snakeClock161(pace){
 const intro=cutEnabled160?(pace===2?650:900):360/pace
 const lead=intro-360/pace
 return {intro,delay:lead+1120/pace,clipMs(ms){
  if(ms<intro)return 360*ms/intro
  const x=360+(ms-intro)*pace
  if(x<900)return x
  if(x<2700)return 900+(x-900)*680/1800
  if(x<3060)return 1580+(x-2700)*260/360
  return x-1220
 }}
}
function snakeFloor158(stage,actor,target,opts={}){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('class','staffSnake158');svg.setAttribute('aria-hidden','true');
 // Keep both ends registered to the projected prop. The front of the
 // colour change travels down the body, then reverses during recall.
 const count=28,showIntro=cutEnabled160;
 svg.innerHTML=`<g class="biteCut160" opacity="0">
 <svg width="640" height="164" overflow="hidden">
 <image class="serpentArt161" href="serpent139.webp" width="640" height="164" preserveAspectRatio="xMidYMid slice"/></svg>
 <path d="M0 1H640M0 163H640" stroke="#e8d796" stroke-width="2"/>
 <path d="M316 0H640V164H268Z" fill="#081a20" opacity=".82"/>
 <path d="M316 0L268 164" stroke="#cbe499" stroke-width="2"/>
 <path class="spark161" d="M0 -14L3 -3L12 0L3 3L0 14L-3 3L-12 0L-3 -3Z" fill="#ffface"/>
 <g text-anchor="middle" font-family="system-ui" font-weight="800" fill="#ccf3a3">
 <text x="464" y="45" font-size="16" letter-spacing="3">모세 · 출애굽기 4장</text>
 <text x="464" y="100" font-size="43" fill="#fff7d4">지팡이의 뱀</text>
 <text x="464" y="134" font-size="20">중독 · 3턴</text></g></g>
 <g class="snakeSkin158">
 <path class="ground" fill="none" stroke="#261918" stroke-linecap="round" opacity=".36"/>
 <path class="contour162" fill="#202d20" stroke="#202d20" stroke-linejoin="round"/>
 <g class="links">${'<path stroke-linecap="round" fill="none"/>'.repeat(count)}</g>
 <path class="belly162" fill="#f8d79a"/>
 <path class="ridge162" fill="#b1c664"/>
 <path class="scutes162" fill="#f4ca69" stroke="#59452a" stroke-width=".48"/>
 <path class="glint" fill="none" stroke="#fff6b5" stroke-linecap="round" opacity=".8"/>
 <g class="face" stroke="#183326" stroke-linejoin="round">
 <path class="tongue" fill="none" stroke="#ed7462" d="M6 1L16 1L20 -1M16 1L20 3"/>
 <g class="jaw"><path fill="#f5cb79" d="M-5 0Q1 6 10 1L6 0Z"/><path fill="#8a3632" d="M-4 0L9 0Q5 3-4 0"/></g>
 <path fill="#488c53" d="M-9 3Q-9-5-4-7L3-6L10-3Q13-1 10 0L1 0Q-4 5-9 3Z"/>
 <path fill="#aabd54" stroke="none" d="M-8-1L-4-6L2-5L9-3L1-3Z"/>
 <path fill="#ffdd99" stroke="none" d="M-7 2L-1 -1L10-1L10 0L0 0Z"/>
 <path fill="#223626" stroke="none" d="M-8-2L-5-4L1-3L-4-1Z"/>
 <circle cx="9" cy="-2" r=".58" fill="#203426" stroke="none"/>
 <path fill="#fff4c1" stroke="none" d="M6 0L8 0L7 3Z"/>
 <path stroke="#c8e981" fill="none" d="M-6-2L-2-5L5-4"/>
 <circle cx="2" cy="-2.7" r="1.9" fill="#ffcd48"/><path d="M2-4V-1.4"/><circle cx="1.35" cy="-3.4" r=".53" stroke="none" fill="white"/></g></g>
 <g class="floorRod171" aria-hidden="true" opacity="0" fill="none" stroke-linecap="round">
  <path class="shade171" stroke="#291c23" stroke-width="4.4" opacity=".64"/>
  <path class="turn171" stroke="#ffc974" stroke-width="2"/>
  <path class="grain171" stroke="#fff5c7" stroke-width=".85"/>
 </g>
 <path class="dust" stroke="#ffe4a2" fill="none" stroke-linecap="round" d="M-5 0L-14 -4M-3 -2L-6 -10M4 -2L11 -9M6 0L16 -2"/> `;
 const parts=new Map(),get=s=>{if(!parts.has(s))parts.set(s,svg.querySelector("."+s));return parts.get(s)},skin=get('snakeSkin158'),links=get('links').children;
 const set=(el,key,value)=>el.setAttribute(key,value);
 function paint(t,tip,butt,to){
  const [sx,sy]=tip,dx=to[0]-sx,dy=to[1]-sy;
  const size=lim(stage.clientWidth/760,.68,1.55),len=lim(Math.hypot(butt[0]-sx,butt[1]-sy),49*size,110*size);
  const rise=ease((t-.93)/.23),strike=ease((t-1.38)/.20),back=ease((t-1.62)/.205);
  const live=rise*(1-back),travel=(.62*ease((t-1.09)/.28)+.38*strike)*(1-back);
  const lift=live*(1-strike)*size*(15+13*ease((t-1.29)/.09));
  const points=[],ground=[];
  for(let i=0;i<=count;i++){
   const u=i/count,coil=Math.sin(Math.PI*u);
   // Compression travels down the spine before the head springs forward.
   const load=ease((t-1.22)/.16)*(1-ease((t-1.38-u*.09)/.13));
   const wave=Math.sin(9*u+22*(t-.93))*coil*(.12+.09*(1-strike)+.07*load)*len;
   const x=sx+(butt[0]-sx)*u*(1-live)+dx*travel-len*u*live*(1-.20*load);
   const y=sy+(butt[1]-sy)*u*(1-live)+dy*travel+wave*live;
   ground.push([x,y+3*size]);
   points.push([x,y-lift*(1-u)**3]);
  }
  const str=p=>'M'+p.map(v=>v.map(a=>a.toFixed(1)).join(' ')).join('L');
  // Build the bands in the moving spine frame, so the highlight, belly
  // and markings turn with the neck instead of sliding along screen Y.
  const widths=[],normals=[],growth=[];
  for(let i=0;i<=count;i++){
   const u=i/count,k=ease((t-.90-u*.125)/.085)*(1-ease((t-1.66+u*.05)/.17));
   const a=points[Math.max(0,i-1)],b=points[Math.min(count,i+1)];
   const tx=a[0]-b[0],ty=a[1]-b[1],mag=Math.hypot(tx,ty)||1;
   normals.push([-ty/mag,tx/mag]);growth.push(k);
   const radius=4.5+1.5*Math.sin(Math.PI*u)-4*u**3+1.2*Math.exp(-((u-.13)**2)/.007);
   widths.push(size*(1.55+k*(radius-1.55)));
  }
  const offset=(i,d)=>[points[i][0]+normals[i][0]*widths[i]*d,points[i][1]+normals[i][1]*widths[i]*d];
  const edge=d=>points.map((_,i)=>offset(i,d));
  const band=(a,b)=>str(edge(a).concat(edge(b).reverse()))+'Z';
  set(get('ground'),'d',str(ground));set(get('ground'),'stroke-width',size*(4+5*live));
  set(get('ground'),'opacity',.38-.15*live*(1-strike));
  set(get('contour162'),'d',band(-1,1));set(get('contour162'),'stroke-width',1.5*size);
  let markings='';
  for(let i=0;i<count;i++){
   const k=growth[i],link=links[count-i-1];
   set(link,'d',str([points[i],points[i+1]]));
   set(link,'stroke-width',widths[i]+widths[i+1]);
   const light=12*normals[i][1]+7*Math.sin(i*.65+t*5);
   set(link,'stroke','rgb('+[132,76,39].map((a,j)=>Math.round(a+(([57,87,41][j]+light)-a)*k)).join(',')+')');
   if(i%3===2&&i<26&&k>.04){
    const span=.36*k;
    markings+=str([offset(i-1,-.17),offset(i,-.17-span),offset(i+1,-.17),offset(i,-.17+span)])+'Z';
   }
  }
  set(get('scutes162'),'d',markings);set(get('scutes162'),'opacity',live);
  set(get('belly162'),'d',band(.52,.88));set(get('belly162'),'opacity',.18+.82*live);
  set(get('ridge162'),'d',band(-.89,-.48));set(get('ridge162'),'opacity',.18+.65*live);
  set(get('glint'),'d',str(edge(-.68)));set(get('glint'),'stroke-width',size*(.38+.54*live));
  const open=ease((t-1.32)/.12)*(1-ease((t-1.54)/.04));
  const tilt=-18*live*(1-strike)+Math.atan2(dy,Math.abs(dx))*57*strike;
  set(get('face'),'transform','translate('+points[0].join(' ')+') rotate('+tilt+') scale('+size*ease((t-.91)/.12)*(1-ease((t-1.68)/.145))+')');
  set(get('jaw'),'transform','rotate('+open*42+' -5 0)');
  set(get('tongue'),'opacity',t>1.13&&t<1.32?1:0);
  skin.style.opacity='1';
 }
 stage.append(svg);opts.add?.(svg);
 let rig=null,rendered=-1
 const release=()=>{rig?.canvas.remove();rig=null}
 try{if(typeof serpent163!=='undefined')rig=serpent163.mount(stage)}catch{release()}

 let raf=0,from=null,to=null,arrived=false,done=false,known=false,last=-1,frozen=0;
 const gone=()=>{if(done)return;done=true;release();cancelAnimationFrame(raf);svg.remove();opts.remove?.(svg)};
 const lim=(a,l=0,h=1)=>Math.max(l,Math.min(h,a));
 const ease=x=>{x=lim(x);return x*x*(3-2*x)};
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
  // The cast clock also controls the cut. Finish before release at 430 ms.
  const cut=get('biteCut160')
  if(showIntro&&cutEnabled160&&t<.36){
   const progress=t/.36,enter=ease(progress/.13),exit=ease((progress-.82)/.18)
   const show=enter*(1-exit),scale=Math.min(w/640,h*.60/164)
   const zoom=1+.055*progress
   set(get('serpentArt161'),'transform','translate('+(-165*(zoom-1))+' '+(-82*(zoom-1))+') scale('+zoom+')')
   set(get('spark161'),'transform','translate('+(316-48*progress)+' '+(164*progress)+')')
   const slide=(enter-1)*.14+exit*.16
   set(cut,'transform','translate('+((w-scale*640)/2+slide*w)+' '+(h*.46-82*scale)+') scale('+scale+')')
   set(cut,'opacity',show)
  }else set(cut,'opacity',0)
  const dust=get('dust'),puff=lim((t-.84)/.22);
  dust.style.opacity=String(t>=.84?1-puff:0);
  if(t>=.84&&t<1.84){
   from=stagePoint158(stage,cue.tip);
   if(!arrived)to=snakeTarget158(stage,target);
   set(dust,'transform','translate('+from.join(' ')+') scale('+(puff*1.7)+')');
  }
  // Rare pole-to-living handoffs follow the same projected rod, not a
  // second prop or a target-anchored sprite. Only the seam is painted over it.
  const floorSign=get('floorRod171'),atFloor=t>=.84&&t<1.18,atRecall=t>=1.65&&t<1.90;
  if(from&&(atFloor||atRecall)){
   const a=from,b=stagePoint158(stage,cue.butt);
   const u=atFloor?lim((t-.84)/.34):1-lim((t-1.65)/.25);
   const m=(k,lift=0)=>[(a[0]+(b[0]-a[0])*k).toFixed(1),(a[1]+(b[1]-a[1])*k+lift).toFixed(1)].join(' ');
   const crest=ease(u),n=[lim(crest-.16),lim(crest+.09)];
   const axis=Math.max(2,Math.min(8,w*.013));
   set(get('shade171'),'d','M'+m(0,axis*.48)+'L'+m(1,axis*.48));
   set(get('turn171'),'d','M'+m(n[0])+'Q'+m(crest,-axis*.25)+' '+m(n[1]));
   set(get('grain171'),'d','M'+m(lim(crest-.035),-axis*.28)+'L'+m(lim(crest+.06),-axis*.44));
   set(floorSign,'opacity',(atFloor?.86:.57)*(1-ease((u-.57)/.43)));
   if(atFloor)svg.dataset.ground171=t.toFixed(3);
  }else set(floorSign,'opacity',0);
  if(from&&to&&t>=.90&&t<1.84&&!cue.rod){
   const pose=!arrived&&t>=1.58?1.58:t,base=stagePoint158(stage,cue.butt)
   if(rig&&rendered!==pose){
    try{
     const spine=rig.draw(pose,from,base,to,stage)
     rendered=pose
     const ground=get('ground')
     skin.style.opacity='1'
     for(const part of skin.children)if(part!==ground)part.style.display='none'
     const delta=pose<1.58?ease((pose-1.06)/.35):1-ease((pose-1.605)/.205)
     const floor=from[1]+(to[1]-from[1])*delta+3
     set(ground,'d',spine.map(([x,y,z],i)=>(i?'L':'M')+x.toFixed(1)+' '+(floor-z*.23).toFixed(1)).join(''))
     set(ground,'stroke-width',lim(w/85,4,13))
    }catch{release();for(const part of skin.children)part.style.display=''}
   }
   if(!rig)paint(pose,from,base,to);
   svg.dataset.phase158=t<1.09?'uncoil':t<1.38?'slither':t<1.58?'strike':'recall';
  }else{if(t>=1.84)release();skin.style.opacity='0';svg.dataset.phase158=t<.90?'rod-drop':'rod-return'}
  if(t>=1.58&&!arrived){
   arrived=true;
   svg.dataset.phase158='contact';svg.dataset.impact158=t.toFixed(3);
   const next=opts.arrive?.();
   if(next){
    stage=next.stage;actor=next.actor;stage.append(svg);if(rig)stage.append(rig.canvas);
   }
  }
  if(t>=2.237||known&&t===0&&arrived){gone();return}
  raf=requestAnimationFrame(tick);
 }
 raf=requestAnimationFrame(tick);return gone;
}

// Store the cinematic preference separately from the campaign and its save data.
let cutEnabled160=true
try{cutEnabled160=localStorage.getItem('calling:cuts160')!=='off'}catch{}
function syncCuts160(){
 if(typeof document!=='undefined')document.documentElement?.classList.toggle('cutsOff160',!cutEnabled160)
}
syncCuts160()
function cutButton160(){
 return '<button type="button" class="cutToggle160" aria-label="스킬 컷신" aria-pressed="'+cutEnabled160+'" onclick="toggleCuts160(this)">컷신 '+(cutEnabled160?'켬':'끔')+'</button>'
}
function toggleCuts160(button){
 cutEnabled160=!cutEnabled160
 syncCuts160()
 button.textContent='컷신 '+(cutEnabled160?'켬':'끔')
 button.setAttribute('aria-pressed',String(cutEnabled160))
 try{localStorage.setItem('calling:cuts160',cutEnabled160?'on':'off')}catch{}
}

function mosesImpact160(stage,foe,kind,pace,later){
 const r=foe.getBoundingClientRect()
 const [x,y]=stagePoint158(stage,{x:r.left+r.width*.5,y:r.top+r.height*(kind===0?.84:.61)})
 const root=document.createElement('div')
 root.setAttribute('aria-hidden','true')
 root.className='mosesContact160'
 root.style.left=x+'px';root.style.top=y+'px'
 stage.append(root)
 const bite=kind===0,sea=kind===1,plague=kind===2
 const radius=Math.max(22,Math.min(76,r.height*.53)),duration=(sea?520:plague?445:bite?365:320)
 const colors=bite?['#ccff72','#63cf83']:sea?['#b5faff','#fff']:plague?['#ffd065','#ff8658']:['#d3fff1','#fff']
 for(let j=0;j<12;j++){
  const bit=document.createElement('i'),a=j*Math.PI/6,d=radius*(.65+(j%3)*.25)
  root.append(bit)
  bit.style.cssText='background:'+colors[j%2]+';height:'+(bite?5:sea?10:plague?15:7)+'px'
  const dx=Math.cos(a)*d,dy=sea?-Math.abs(Math.sin(a))*d*1.6:bite?-d*.85+Math.sin(a)*d*.45:Math.sin(a)*d
  bit.animate?.([{opacity:0,transform:'scale(.2)'},{opacity:1,offset:.15},{opacity:.85,offset:.55,transform:'translate('+dx*.8+'px,'+dy+'px) rotate('+(a*57+90)+'deg)'},{opacity:0,transform:'translate('+dx+'px,'+(dy+(sea?d:8))+'px) scale(.1)'}],{duration:duration/pace,fill:'both'})
 }
 if(bite){
  const art=foe.querySelector('svg.traveler,svg.edenArt82')
  art?.animate?.([{translate:'0 0'},{translate:'4px -3px',filter:'brightness(1.65) saturate(.5)',offset:.2},{translate:'-2px 0',offset:.52},{translate:'0 0'}],{duration:240/pace})
 }
 later(duration+25,()=>root.remove())
}
