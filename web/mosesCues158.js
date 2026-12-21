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
// Stretch only the first 360 ms of the raised-staff anticipation. All
// later keys, including release at 430 ms, use the unmodified clip clock.
function snakeClock161(pace){
 if(!cutEnabled160)return null
 const intro=pace===2?650:900
 return {intro,delay:intro-360/pace,
  clipMs:ms=>ms<intro?360*ms/intro:360+(ms-intro)*pace}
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
 <g class="links">${'<path stroke-linecap="round" fill="none"/>'.repeat(count)}</g>
 <path class="glint" fill="none" stroke="#ffea92" stroke-dasharray="3 4" opacity=".85"/>
 <g class="face" stroke="#183326" stroke-linejoin="round">
 <path class="tongue" fill="none" stroke="#ed7462" d="M6 1L16 1L20 -1M16 1L20 3"/>
 <g class="jaw"><path fill="#f5cb79" d="M-5 0Q1 6 10 1L6 0Z"/><path fill="#8a3632" d="M-4 0L9 0Q5 3-4 0"/></g>
 <path fill="#488c53" d="M-8 2Q-7-8 1-6L10-3L11 0L1 0Q-4 4-8 2Z"/>
 <path fill="#fff4c1" stroke="none" d="M6 0L8 0L7 3Z"/>
 <path stroke="#c8e981" fill="none" d="M-6-2L-2-5L5-4"/>
 <circle cx="2" cy="-2.7" r="1.9" fill="#ffcd48"/><path d="M2-4V-1.4"/></g></g>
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
   const wave=Math.sin(9*u+22*(t-.93))*coil*(.14+.09*(1-strike))*len;
   const x=sx+(butt[0]-sx)*u*(1-live)+dx*travel-len*u*live;
   const y=sy+(butt[1]-sy)*u*(1-live)+dy*travel+wave*live;
   ground.push([x,y+3*size]);
   points.push([x,y-lift*(1-u)**3]);
  }
  const str=p=>'M'+p.map(v=>v.map(a=>a.toFixed(1)).join(' ')).join('L');
  set(get('ground'),'d',str(ground));set(get('ground'),'stroke-width',7*size);
  for(let i=0;i<count;i++){
   const u=i/count,k=ease((t-.90-u*.125)/.085)*(1-ease((t-1.66+u*.05)/.17));
   const link=links[count-i-1],p=points[i],q=points[i+1];
   set(link,'d',str([p,q]));
   set(link,'stroke-width',size*(3.5+k*(5+2*Math.sin(u*Math.PI)-7*u**3)));
   set(link,'stroke','rgb('+[137,81,42].map((a,j)=>Math.round(a+(([44,111,65][j]+(i%3===0?24:0))-a)*k)).join(',')+')');
  }
  set(get('glint'),'d',str(points.map(([x,y])=>[x,y-2*size*live])));
  set(get('glint'),'stroke-width',size*(.45+live));
  const open=ease((t-1.32)/.12)*(1-ease((t-1.54)/.04));
  const tilt=-18*live*(1-strike)+Math.atan2(dy,Math.abs(dx))*57*strike;
  set(get('face'),'transform','translate('+points[0].join(' ')+') rotate('+tilt+') scale('+size*ease((t-.91)/.12)*(1-ease((t-1.68)/.145))+')');
  set(get('jaw'),'transform','rotate('+open*42+' -5 0)');
  set(get('tongue'),'opacity',t>1.13&&t<1.32?1:0);
  skin.style.opacity='1';
 }
 stage.append(svg);opts.add?.(svg);
 let raf=0,from=null,to=null,arrived=false,done=false,known=false,last=-1,frozen=0;
 const gone=()=>{if(done)return;done=true;cancelAnimationFrame(raf);svg.remove();opts.remove?.(svg)};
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
  if(from&&to&&t>=.90&&t<1.84&&!cue.rod){
   paint(!arrived&&t>=1.58?1.58:t,from,stagePoint158(stage,cue.butt),to);
   svg.dataset.phase158=t<1.09?'uncoil':t<1.38?'slither':t<1.58?'strike':'recall';
  }else{skin.style.opacity='0';svg.dataset.phase158=t<.90?'rod-drop':'rod-return'}
  if(t>=1.58&&!arrived){
   arrived=true;
   svg.dataset.phase158='contact';svg.dataset.impact158=t.toFixed(3);
   const next=opts.arrive?.();
   if(next){
    stage=next.stage;actor=next.actor;stage.append(svg);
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
