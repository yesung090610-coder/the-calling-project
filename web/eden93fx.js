function edenSkillFx93(stage,source,targets,pattern,pace,at){
 if(!['bite','coil','fruit'].includes(pattern)||!stage||!source||!Number.isFinite(at)||at<0||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const b=stage.getBoundingClientRect(),speed=pace===2?2:1;
 const loc=(u,t)=>{const r=u.getBoundingClientRect();return [Math.min(b.width-12,Math.max(12,r.left-b.left+r.width*.5)),Math.min(b.height-12,Math.max(12,r.top-b.top+r.height*t))]};
 const live=[...new Set(targets.filter(u=>u&&stage.contains(u)))].filter(u=>{const r=u.getBoundingClientRect();return r.width&&r.height;});
 const spots=(pattern==='bite'?live.slice(0,1):live).map(u=>loc(u,pattern==='coil'?.83:.56));
 if(!b.width||!b.height||!spots.length)return;
 const layer=document.createElement('i');layer.className='edenSkill93';layer.dataset.edenPattern93=pattern;layer.setAttribute('aria-hidden','true');stage.append(layer);
 const s=Math.max(24,Math.min(54,b.width*.113)),mark=(pt,w,h,body,k='')=>{const n=document.createElement('i');n.className='edenMark93 '+k;n.style.cssText='left:'+pt[0]+'px;top:'+pt[1]+'px;width:'+w+'px;height:'+h+'px';if(body)n.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true">'+body+'</svg>';layer.append(n);return n;};
 const pos=(dx=0,dy=0,scale=1,r=0)=>'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale('+scale+') rotate('+r+'deg)';
 const play=(n,frames,delay,duration)=>n.animate?.(frames,{delay:delay/speed,duration:duration/speed,fill:'both',easing:'ease-out'});
 const shapes={
 bite:'<path d="M16 23Q27 20 37 29L49 69Q37 65 31 53L21 34Z M80 27Q70 22 61 30L52 69Q64 62 68 52L77 35Z" fill="#fcf7bd" stroke="#626e38" stroke-width="4"/><path d="M19 55q14 22 42 23m3-31 17 8" fill="none" stroke="#bed57d" stroke-width="4" stroke-linecap="round"/>',
 coil:'<ellipse cx="50" cy="63" rx="43" ry="25" fill="#d39b5a" fill-opacity=".18" stroke="#dba25b" stroke-width="3"/><path d="M8 64C7 35 73 30 89 52C104 75 58 84 30 74C5 66 36 49 60 50C82 50 83 63 69 69" fill="none" stroke="#ffda8c" stroke-width="4" stroke-linecap="round"/>',
 fruit:'<circle cx="50" cy="50" r="36" fill="#9150a9" fill-opacity=".23" stroke="#d296df" stroke-width="4" stroke-dasharray="9 5"/><path d="M19 50Q50 25 81 50Q50 75 19 50Z M50 41v18" fill="none" stroke="#f6d8fc" stroke-width="5"/>'
 };
 if(pattern==='fruit'){
  const fruit='<path d="M48 32Q43 20 53 10M52 25Q59 8 77 14Q73 27 52 25Z" fill="#a7c674" stroke="#ded490" stroke-width="4"/><path d="M48 35Q23 20 15 47Q8 69 29 84Q43 96 50 84Q61 95 78 79Q92 64 86 47Q81 24 48 35Z" fill="#cf553b" stroke="#ffcd7f" stroke-width="5"/><path d="M24 56Q24 42 38 41" fill="none" stroke="#ffe2a1" stroke-width="5" stroke-linecap="round"/>';
  const pin=loc(source,.47),[x,y]=[spots[0][0]-pin[0],spots[0][1]-pin[1]];
  play(mark(pin,s*1.52,s*1.52,shapes.fruit,'edenHalo93'),[{opacity:0,transform:pos(0,0,.23,-28)},{opacity:.59,transform:pos(0,-10,.92,0),offset:.34},{opacity:.49,transform:pos(0,-11,1.07,25),offset:.66},{opacity:0,transform:pos(0,-12,1.34,46)}],0,Math.max(1,at*.73));
  play(mark(pin,s,s,fruit,'edenFruit93'),[{opacity:0,transform:pos(0,0,.25,-15)},{opacity:1,transform:pos(0,-12,1),offset:.5},{opacity:.95,transform:pos(x*.65,y*.65-10,1,12),offset:.83},{opacity:0,transform:pos(x,y,1.22,20)}],0,Math.max(1,at));
 }
 for(const p of spots){
  const n=mark(p,s*(pattern==='coil'?1.44:1),s,shapes[pattern],'edenSigil93');
  play(n,[{opacity:0,transform:pos(0,0,.4)},{opacity:1,transform:pos(),offset:.15},{opacity:.64,transform:pos(0,-4,1.18),offset:.55},{opacity:0,transform:pos(0,-8,1.45)}],at,pattern==='fruit'?540:400);
  for(let i=0;i<(pattern==='fruit'?12:7);i++){
   const a=i*2.39996,r=s*(.43+.09*(i%4)),dx=Math.cos(a)*r,dy=Math.sin(a)*r*.62,sz=2+i%4;
   play(mark(p,sz,sz,'','edenDust93'),[{opacity:0,transform:pos(0,0,.5)},{opacity:.96,transform:pos(dx*.24,dy*.24,1),offset:.16},{opacity:0,transform:pos(dx,dy-4,.3,40+i*7)}],at+i%3*12,300+i%3*40);
  }
 }
 setTimeout(()=>layer.remove(),(at+590)/speed);
}
