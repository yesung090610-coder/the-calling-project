// Eden story art direction, entirely presentation-only. No state or damage is authored here.
const edenClamp99=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
function edenEyePlate99(){
 let scales='',fibers='';
 for(let row=0;row<5;row++)for(let col=0;col<11;col++){
  const x=col*19+(row%2)*9-13,y=row*14-1;
  scales+='<path d="M'+x+' '+y+'q8 -7 19 -3q-2 10 -13 15q-7 -3 -6 -12Z" fill="'+['#354835','#314236','#455539','#4e5537'][(row*11+col*7)%4]+'" stroke="#1d2c26" stroke-width=".9"/><path d="M'+(x+1)+' '+y+'q9 -5 15 -3" fill="none" stroke="#a6aa75" stroke-opacity=".50" stroke-width=".75"/>';
 }
 for(let i=0;i<52;i++){let a=i*2*Math.PI/52,c=Math.cos(a),s=Math.sin(a),r=17+(i%4)*1.4;fibers+='<path d="M'+(100+c*r).toFixed(1)+' '+(42+s*r).toFixed(1)+'Q'+(100+c*13-s*2).toFixed(1)+' '+(42+s*13+c*2).toFixed(1)+' '+(100+c*(7+i%3)).toFixed(1)+' '+(42+s*(7+i%3)).toFixed(1)+'" stroke="'+(i%3?'#6b3820':'#ffe8a2')+'" stroke-width="'+(i%3?.5:1)+'" fill="none"/>';}
 return '<svg class="edenOculus99" viewBox="0 0 194 84" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="edenIris99"><stop stop-color="#fff1a7"/><stop offset=".4" stop-color="#dc9846"/><stop offset=".82" stop-color="#cc783d"/><stop offset="1" stop-color="#4a2e23"/></radialGradient><clipPath id="edenLid99"><path d="M44 47Q85 4 121 23Q140 29 156 38Q125 65 92 67Q66 66 44 47Z"/></clipPath></defs>'+scales+'<path d="M39 48Q73 6 113 14Q140 20 162 37Q144 63 102 73Q66 77 39 48Z" fill="#111b17"/><g clip-path="url(#edenLid99)"><path d="M36 8H169V74H36Z" fill="#c9ac68"/><g class="edenIrisTrack99"><circle cx="100" cy="42" r="27" fill="url(#edenIris99)"/>'+fibers+'<path class="edenSlit99" d="M99 15Q83 40 100 67Q115 44 99 15Z" fill="#0c1411"/><path d="M97 24l-1 11 2-4 2-6m2 13 2-6" stroke="#fff4bd" stroke-width="2" fill="none"/><circle cx="92" cy="43" r="1.5" fill="#ffde8b"/></g></g><path d="M39 46Q75 3 112 16Q141 24 160 36Q132 28 118 25Q83 13 45 49Z" fill="#526345" stroke="#24332b" stroke-width="2"/><path d="M48 51Q74 73 98 67Q132 64 153 42" fill="none" stroke="#aba96f" stroke-width="2"/></svg>';
}
function edenVeil99(){
 let leaves='';
 for(let i=0;i<15;i++){const x=6+i*6.5,y=19+Math.sin(i*.92)*13+i*.8,r=-33+Math.sin(i*2.8)*37;leaves+='<path transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+r.toFixed(1)+')" d="M0 0C-5 6 -15 10 -19 9C-17 1 -9 -4 0 0Z" fill="'+(i%2?'#172c22':'#233629')+'" stroke="#576648" stroke-width=".42"/>';}
 return '<svg viewBox="0 0 100 75" class="edenBough99" preserveAspectRatio="none" aria-hidden="true"><path d="M-8 5Q45 42 108 21" fill="none" stroke="#243126" stroke-width="4"/>'+leaves+'</svg>';
}
function edenSlate99(stage,kind,pace,reduced){
 if(!stage?.isConnected)return;
 const ph=kind==='phase',previous=stage.querySelector('.edenSlate99');
 if(previous){if(!ph||previous.dataset.edenShot99===kind)return;previous.remove();}
 const frame=document.createElement('aside');frame.className='edenSlate99 '+(ph?'edenSlatePhase99':'edenSlateEntry99');
 frame.dataset.edenShot99=kind;frame.setAttribute('role','status');frame.style.setProperty('--shot99',(ph?1810:1740)/pace+'ms');
 frame.innerHTML='<div class="edenSlatePaper99" aria-hidden="true"></div><div class="edenSlateClose99">'+(ph?edenEyePlate99():'<div class="edenMacroHead99" aria-hidden="true"></div>')+'</div>'+edenVeil99()+'<div class="edenSlateType99"><small>창세기 3장 · '+(ph?'두 번째 국면':'동산의 세 시험')+'</small><strong>'+(ph?'깊어지는 유혹':'에덴의 뱀')+'</strong><i></i></div>';
 if(reduced)frame.classList.add('edenSlateStill99');
 stage.append(frame);setTimeout(()=>frame.remove(),(reduced?930:ph?1840:1780)/pace);
}
function edenScales99(region){
 // Armour follows the exact body contours of the selected 1024px illustration.
 // Two linked marquise rows catch the light on top of the creature's actual scales.
 const patches=region==='trunk'?[[429,666,-36,1],[468,636,-29,1],[512,623,-22,1],[562,608,-20,.92],[606,591,-25,.86],[645,568,-35,.82],[480,872,-27,.86],[522,848,-29,.98],[566,824,-26,.98],[611,801,-30,.89],[651,778,-37,.76]]:
 region==='neck'?[[432,384,-48,.73],[449,359,-55,.83],[462,335,-54,.8]]:[[281,408,-12,.45],[301,400,-12,.53],[344,397,-5,.57],[369,401,2,.51]];
 let shapes='';for(const [x,y,a,z] of patches){shapes+='<g transform="translate('+x+' '+y+') rotate('+a+') scale('+z+')"><path d="M-20 0Q-6 -14 16 -10Q19 1 5 11Q-9 12 -20 0Z" fill="#4a4245" stroke="#c39a69" stroke-width="2.2"/><path d="M-14 -1Q-4 -7 9 -7L4 3L-4 6Z" fill="#95725c"/><path d="M-9 -2Q-2 -6 9 -7" stroke="#fbe6a4" stroke-width="2" fill="none"/></g>';}
 return '<g class="edenSecondSkin99" aria-hidden="true">'+shapes+'</g>';
}
function edenViperEye99(){
 return '<g class="edenSecondSkin99" aria-hidden="true"><ellipse cx="326" cy="420" rx="9" ry="10" fill="#c66729" stroke="#ffe69a" stroke-width="2.2"/><path d="M326 411Q321 420 326 430Q330 421 326 411Z" fill="#1a1a15"/><circle cx="323" cy="416" r="1.9" fill="#fff9d8"/></g>';
}
function edenCineBody99(stage,source,rig,to,kind){
 if(!rig||!['bite','coil'].includes(kind))return null;
 const rect=rig.getBoundingClientRect(),b=stage.getBoundingClientRect();
 if(rect.width<1||rect.height<1||!b.width)return null;
 const svgNS='http://www.w3.org/2000/svg',node=sel=>document.createElementNS(svgNS,sel);
 const scale=Math.min(rect.width/875,rect.height/1024), ox=rect.left-b.left+(rect.width-875*scale)/2-95*scale,oy=rect.top-b.top+(rect.height-1024*scale)/2;
 const world=(x,y)=>[ox+x*scale,oy+y*scale], root=kind==='bite'?world(503,309):world(639,935),rest=kind==='bite'?world(330,453):world(524,966);
 const bite=kind==='bite',orig=rig.querySelector(bite?'.edenRigFace92':'.edenRigTail92');if(!orig)return null;
 const wrap=node('svg');wrap.classList.add('edenLash99');wrap.setAttribute('viewBox','0 0 '+b.width+' '+b.height);wrap.dataset.lash99=kind;wrap.setAttribute('aria-hidden','true');
 const path=(cl,col,lw)=>{let el=node('path');el.setAttribute('class',cl);el.setAttribute('fill','none');el.setAttribute('stroke',col);el.setAttribute('stroke-width',String(lw));el.setAttribute('stroke-linecap','round');wrap.append(el);return el};
 const dark=stage.classList.contains('edenDusk96'),thick=Math.max(3.2,Math.min(b.width*.038,scale*(bite?82:66))), hull=path('edenSpine99','#192b20',thick*1.13), belly=path('edenBelly99',dark?'#665e4e':'#8c8753',thick*.98),back=path('edenBack99',dark?'#403d4a':'#4f7044',thick*.76),keel=path('edenKeel99',dark?'#b58b69':'#98ad70',thick*.25);
 const marks=node('g');wrap.append(marks);
 const flecks=Array.from({length:24},()=>{const q=node('path');q.setAttribute('fill','none');q.setAttribute('stroke',dark?'#e9ba7f':'#d2cc91');q.setAttribute('stroke-width',Math.max(.72,thick*.051));marks.append(q);return q});
 const pivot=node('g'),face=node('g');pivot.append(face);const copy=orig.cloneNode(true);copy.removeAttribute('class');face.append(copy);wrap.append(pivot);
 if(bite){copy.querySelectorAll('.edenRigEye92').forEach(e=>e.remove());}
 wrap.style.visibility='hidden';stage.append(wrap);
 const fwd=to[0]<=root[0]?-1:1, target=bite?[rest[0]+fwd*Math.min(Math.abs(to[0]-rest[0])*.36,scale*235),rest[1]+edenClamp99((to[1]-rest[1])*.22,-scale*70,scale*86)]:[root[0]+fwd*Math.min(b.width*.17,scale*440),root[1]+Math.min(4,b.height*.014)];
 // A matched, bevel-edged contact insert bridges the tactical distance without
 // stretching a stationary snake seven body lengths across the formation.
 let insert=null,portrait=null,paneShade=null;
 if(bite){
  insert=node('g');insert.setAttribute('class','edenContactPlate99');insert.setAttribute('visibility','hidden');
  const width=Math.max(105,Math.min(b.width*.37,300)),height=width*.412;
  let px=edenClamp99(to[0]-width*.47,4,Math.max(4,b.width-width-4)),py=edenClamp99(to[1]-height*.61,3,Math.max(3,b.height-height-3));
  const edge='M0 '+height*.19+'L'+(width*.12)+' 0H'+width+'L'+(width*.92)+' '+(height*.78)+'L'+(width*.82)+' '+height+'H0Z';
  // Approximate camera angle: keep the victim visible underneath the cut and
  // let the trailing corner point to the actual wound site.
  py=Math.max(3,py-height*.60);
  insert.setAttribute('transform','translate('+px+' '+py+')');
  const defs=node('defs');defs.innerHTML='<clipPath id="edenPunchCrop99"><path d="'+edge+'"/></clipPath><linearGradient id="edenInkWash99" x2="1" y2=".2"><stop stop-color="#17281f"/><stop offset=".64" stop-color="#374239"/><stop offset="1" stop-color="#645f3c"/></linearGradient>';
  insert.append(defs);const panel=node('g');panel.setAttribute('clip-path','url(#edenPunchCrop99)');insert.append(panel);
  const bg=node('path');bg.setAttribute('d',edge);bg.setAttribute('fill','url(#edenInkWash99)');panel.append(bg);
  const etch=node('g');etch.setAttribute('aria-hidden','true');
  let line='';for(let i=0;i<14;i++){const y=height*(i+.2)/14,x=width*(.61+(i*37%26)/100);
   line+='<path d="M'+(width*1.04)+' '+y+' L'+x+' '+(y+height*(.45-i/14)*.21)+'" stroke="'+(i%3?'#c8c486':'#f0de9e')+'" stroke-opacity="'+(i%3?.34:.74)+'" stroke-width="'+(i%3?.7:1.45)+'"/>';}
  etch.innerHTML=line;panel.append(etch);
  const tile=node('svg');tile.setAttribute('x',-width*.02);tile.setAttribute('y',-height*.08);tile.setAttribute('width',width*.95);tile.setAttribute('height',height*1.19);tile.setAttribute('viewBox','213 353 322 206');tile.setAttribute('preserveAspectRatio','xMidYMid slice');
  // Include the exposed neck, face, teeth, separate jaw and tongue from the real art.
  // Clip to the actual raster silhouette so the canopy never travels with the head.
  const piece=rig.querySelector('.edenRigNeck92')?.cloneNode(true);
  if(piece){piece.removeAttribute('class');tile.append(piece);}
  portrait=tile;panel.append(tile);
  const rim=node('path');rim.setAttribute('d',edge);rim.setAttribute('fill','none');rim.setAttribute('stroke',dark?'#c7a178':'#d1c797');rim.setAttribute('stroke-width','1.15');insert.append(rim);
  paneShade=node('path');paneShade.setAttribute('d','M'+(width*.11)+' '+(height*.94)+'h'+(width*.65));paneShade.setAttribute('stroke','#e3d9b1');paneShade.setAttribute('stroke-width','.8');insert.append(paneShade);
  wrap.append(insert);
 }
 const s=edenClamp99, mix=(a,c,t)=>a+(c-a)*t, bez=(v,a,c,d,t)=>Math.pow(1-t,3)*v+3*(1-t)*(1-t)*t*a+3*(1-t)*t*t*c+t*t*t*d;
 function show(t,age){
  const start=bite?.68:.48,post=age!=null;
  const l=post?1-s(((age||0)-(bite?.12:.14))/(bite?.63:.62)):s((t-start)/(1-start));
  const u=post?l*l*(3-2*l):Math.pow(l,bite?1.85:1.28);
  if(u<.003){wrap.style.visibility='hidden';rig.removeAttribute('data-extension99');return;}
  wrap.style.visibility='visible';if(rig.dataset.extension99!==kind)rig.dataset.extension99=kind;
  let tip=[mix(rest[0],target[0],u),mix(rest[1],target[1],u)];
  const arc=Math.sin(Math.PI*u),air=bite?Math.min(b.height*.15,77):Math.min(b.height*.21,scale*650);
  tip[1]-=arc*air;
  if(insert){const fade=post?1-s(((age||0)-.20)/.42):s((t-.80)/.19);insert.setAttribute('opacity',fade.toFixed(3));insert.setAttribute('visibility',fade>.004?'visible':'hidden');
   if(portrait){portrait.setAttribute('viewBox',(post?(213+9*(1-l)):221-8*fade)+' '+(post?352+4*(1-l):355-3*fade)+' 322 206');
    const panelJaw=portrait.querySelector('.edenRigJaw92');if(panelJaw)panelJaw.setAttribute('transform','rotate('+(post?12*l:-20*fade)+' 373 459)');}}
  const dx=tip[0]-root[0],dy=tip[1]-root[1], reach=Math.abs(dx);
  const c1=[root[0]+fwd*Math.min(reach*.3,scale*185),root[1]-(bite?1:1)*thick*(bite?2.1:1.45)],c2=[tip[0]-fwd*reach*(bite?.20:.28),tip[1]+(bite?1.56:-.88)*thick-arc*air*.26];
  const d=(off=0)=>'M'+root[0]+' '+(root[1]+off)+'C'+c1[0]+' '+(c1[1]+off)+' '+c2[0]+' '+(c2[1]+off)+' '+tip[0]+' '+(tip[1]+off);
  hull.setAttribute('d',d());belly.setAttribute('d',d(thick*.04));back.setAttribute('d',d(-thick*.085));keel.setAttribute('d',d(-thick*.15));keel.setAttribute('opacity','.4');
  const count=Math.min(flecks.length,Math.max(8,Math.floor(reach/(thick*.40))+1));
  for(let i=0;i<flecks.length;i++){const q=flecks[i];if(i>=count){q.setAttribute('d','');continue;}
   const z=(i+.5)/count,px=bez(root[0],c1[0],c2[0],tip[0],z),py=bez(root[1],c1[1],c2[1],tip[1],z);
   q.setAttribute('fill',i%3?(dark?'#584f4c':'#687e4e'):(dark?'#78624f':'#7c945c'));q.setAttribute('d','M'+(px-thick*.22)+' '+(py-thick*.21)+'q'+(thick*.17)+' '+(-thick*.18)+' '+(thick*.40)+' '+(-thick*.07)+'q'+(-thick*.05)+' '+(thick*.26)+' '+(-thick*.22)+' '+(thick*.25));
  }
  const degrees=bite?(-fwd*edenClamp99(dy/Math.max(25,reach)*-30,-17,16)):(-arc*39+(post?l*9:0)),k=scale*(bite?1+.23*u:1+.22*u);
  pivot.setAttribute('transform','translate('+tip.join(' ')+') rotate('+degrees+') scale('+k+')');
  face.setAttribute('transform',bite?'translate(-330 -453)':'translate(-524 -966)');
  if(bite){const jaw=copy.querySelector('.edenRigJaw92');if(jaw)jaw.setAttribute('transform','rotate('+(post?12*l:-22*l)+' 373 459)');}
 }
 return {show,close(){rig.removeAttribute('data-extension99');wrap.remove()}};
}
