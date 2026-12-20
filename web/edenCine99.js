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
// The striking silhouette must never include the tree raster, even if external SVG masks fail.
function edenStrikeHead102(node,dark){
 const head=node('g');
 const skin=dark?'#534957':'#587747',light=dark?'#af8264':'#a6b66a';
 head.innerHTML=`
 <g stroke="#19251f" stroke-linejoin="round" stroke-width="6">
 <g class="edenRigJaw92">
 <path fill="#c19e63" d="M391 442Q374 547 243 551Q215 550 224 534Q328 501 347 445Z"/>
 <path fill="#641f30" d="M381 443Q335 531 224 534Q232 517 302 493L345 437Z"/>
 <path fill="#dc6861" stroke="none" d="M239 529Q282 497 338 484Q310 513 239 529"/>
 <path fill="#fff6cf" stroke-width="3" d="M268 520L254 493L282 514M295 509L283 485L307 502"/>
 </g>
 <path fill="#501c2a" d="M390 429Q346 467 337 496L304 459Z"/>
 <path fill="#fff7dc" stroke-width="4" d="M243 449Q240 482 270 503Q261 476 276 451ZM295 450L311 480L316 447Z"/>
 <path fill="${skin}" d="M410 436Q384 474 345 461Q285 448 238 461Q199 457 211 423L253 408Q296 372 355 382Q404 388 410 436Z"/>
 <path fill="#d2b77b" stroke-width="3" d="M213 439Q256 443 297 433Q320 434 367 458Q284 449 239 462Q217 460 213 439Z"/>
 <path fill="${light}" stroke="none" d="M216 424L260 409Q317 367 380 398L313 393L273 416Z"/>
 <path fill="#202921" stroke-width="3" d="M229 430L245 423L239 432ZM273 414Q320 401 381 422L330 419Q297 446 273 414Z"/>
 <ellipse cx="303" cy="417" rx="14" ry="12" fill="#ffb52d" stroke-width="3"/>
 <path fill="#31171b" stroke="none" d="M303 405Q296 417 303 429Q310 417 303 405"/>
 <circle cx="297" cy="413" r="3.8" fill="white" stroke="none"/>
 <path fill="none" stroke="${light}" stroke-width="4" d="M272 408L320 401L348 412M349 426l14 11 16-9M370 402l12 12 8-5M328 392l11 9 10-7"/>
 </g>`;
 return head;
}
// Only real joint pixels enter the moving layer. Cross-SVG clip paths are not
// reliable during compositing; make already-masked textures once for each form.
const serpentCuts127={head:[200,87,316,278],jaw:[255,268,205,192],tail:[382,872,448,128]};
const serpentTiles127={};
function prepareSerpent127(){
 if(typeof Image!=='function'||typeof Path2D!=='function'||typeof serpentParts122!=='function')return;
 const paths=serpentParts122();
 for(const form of [17,18]){
  if(serpentTiles127[form])continue;
  const tiles=serpentTiles127[form]={},image=new Image();
  image.onload=()=>{
   for(const [key,[x,y,w,h]] of Object.entries(serpentCuts127)){
    try{
     const tile=document.createElement('canvas');tile.width=w;tile.height=h;
     const g=tile.getContext('2d');if(!g)continue;
     g.translate(-x,-y);g.clip(new Path2D(paths[key]));
     g.drawImage(image,x,y,w,h,x,y,w,h);
     tiles[key]=tile.toDataURL('image/png');
    }catch{} // Fall back to anatomical vectors, never to the full illustration.
   }
  };
  image.src='/garden122-'+form+'.webp';
 }
}
function strikePart127(node,kind,dark){
 const cut=serpentTiles127[dark?18:17],part=node('g');
 const set=(el,attrs)=>{for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));return el};
 const tile=key=>{const [x,y,width,height]=serpentCuts127[key];return set(node('image'),{x,y,width,height,href:cut[key]})};
 if(kind==='bite'&&cut?.head&&cut?.jaw){
  const jaw=set(node('g'),{class:'edenRigJaw92'});jaw.append(tile('jaw'));part.append(jaw,tile('head'));
  part.append(set(node('ellipse'),{cx:357,cy:246,rx:8,ry:9,fill:dark?'#e6782e':'#ffcf42'}),set(node('path'),{d:'M357 237q-5 8 0 18q5 -9 0 -18',fill:'#24150e'}),set(node('circle'),{cx:354,cy:242,r:2.2,fill:'#fff4bb'}));return part;
 }
 if(kind==='coil'&&cut?.tail){part.append(tile('tail'));return part;}
 if(kind==='bite'){
  // Position the old local vector jaw over the same contact pivot.
  const v=edenStrikeHead102(node,dark);v.setAttribute('transform','translate(105 -148)');part.append(v);
 }else{
  part.append(set(node('path'),{d:'M830 912C737 870 676 884 607 914C570 930 562 948 524 966C590 969 623 943 678 936C738 928 770 922 830 924Z',fill:dark?'#665647':'#708550',stroke:dark?'#392c34':'#263c28','stroke-width':8}));
  part.append(set(node('path'),{d:'M793 914Q682 895 569 952',fill:'none',stroke:dark?'#c19472':'#adba76','stroke-width':5}));
 }
 return part;
}
function edenCineBody99(stage,source,rig,to,kind){
 if(!rig||!['bite','coil'].includes(kind))return null;
 const rect=rig.getBoundingClientRect(),b=stage.getBoundingClientRect();
 if(rect.width<1||rect.height<1||!b.width)return null;
 const svgNS='http://www.w3.org/2000/svg',node=sel=>document.createElementNS(svgNS,sel);
 const fresh=rig.classList?.contains("serpent122"),view=fresh?1024:875;
 const scale=Math.min(rect.width/view,rect.height/1024), ox=rect.left-b.left+(rect.width-view*scale)/2-(fresh?0:95)*scale,oy=rect.top-b.top+(rect.height-1024*scale)/2;
 const world=(x,y)=>[ox+x*scale,oy+y*scale], root=fresh?(kind==='bite'?world(475,192):world(793,904)):kind==='bite'?world(503,309):world(639,935),rest=fresh?(kind==='bite'?world(330,301):world(524,966)):kind==='bite'?world(330,453):world(524,966);
 const bite=kind==='bite';
 if(fresh)prepareSerpent127();
 const orig=fresh||bite?null:rig.querySelector('.edenRigTail92');if(!fresh&&!bite&&!orig)return null;
 const wrap=node('svg');wrap.classList.add('edenLash99');wrap.setAttribute('viewBox','0 0 '+b.width+' '+b.height);wrap.dataset.lash99=kind;wrap.setAttribute('aria-hidden','true');
 const path=(cl,col,lw)=>{let el=node('path');el.setAttribute('class',cl);el.setAttribute('fill','none');el.setAttribute('stroke',col);el.setAttribute('stroke-width',String(lw));el.setAttribute('stroke-linecap','round');wrap.append(el);return el};
 const dark=stage.classList.contains('edenDusk96'),thick=Math.max(3.2,Math.min(b.width*.038,scale*(bite?82:66))), hull=path('edenSpine99','#192b20',thick*1.13), belly=path('edenBelly99',dark?'#665e4e':'#8c8753',thick*.98),back=path('edenBack99',dark?'#403d4a':'#4f7044',thick*.76),keel=path('edenKeel99',dark?'#b58b69':'#98ad70',thick*.25);
 const marks=node('g');wrap.append(marks);
 const flecks=Array.from({length:24},()=>{const q=node('path');q.setAttribute('fill','none');q.setAttribute('stroke',dark?'#e9ba7f':'#d2cc91');q.setAttribute('stroke-width',Math.max(.72,thick*.051));marks.append(q);return q});
 const pivot=node('g'),face=node('g');pivot.append(face);const copy=fresh?strikePart127(node,kind,dark):bite?edenStrikeHead102(node,dark):orig.cloneNode(true);copy.removeAttribute('class');face.append(copy);wrap.append(pivot);

 wrap.style.visibility='hidden';stage.append(wrap);
 const fwd=to[0]<=root[0]?-1:1;
 const target=bite?(fresh?to:[to[0]-fwd*Math.min(scale*40,15),to[1]]):[root[0]+fwd*Math.min(b.width*.27,scale*560),root[1]+Math.min(4,b.height*.014)];
 const s=edenClamp99, mix=(a,c,t)=>a+(c-a)*t, bez=(v,a,c,d,t)=>Math.pow(1-t,3)*v+3*(1-t)*(1-t)*t*a+3*(1-t)*t*t*c+t*t*t*d;
 function show(t,age){
  const start=bite?.61:.38,post=age!=null;
  const l=post?1-s(((age||0)-(bite?.12:.14))/(bite?.63:.62)):s((t-start)/(1-start));
  const u=l*l*(3-2*l);
  if(u<.003){wrap.style.visibility='hidden';rig.removeAttribute('data-extension99');return;}
  wrap.style.visibility='visible';if(rig.dataset.extension99!==kind)rig.dataset.extension99=kind;
  let tip=[mix(rest[0],target[0],u),mix(rest[1],target[1],u)];
  const arc=Math.sin(Math.PI*u),air=bite?Math.min(b.height*.15,77):Math.min(b.height*.21,scale*650);
  tip[1]-=arc*air*(post?.42:1);
  if(!bite)tip[0]+=fwd*arc*thick*.77;

  const dx=tip[0]-root[0],dy=tip[1]-root[1], reach=Math.abs(dx);
  const load=fresh&&bite?Math.sin(Math.PI*u)*(post?.45:1):0
  const c1=[root[0]+fwd*(Math.min(reach*.3,scale*185)-load*thick*2.4),root[1]-thick*((bite?2.1:1.45)+load*.82)],c2=[tip[0]-fwd*reach*(bite?.20:.28),tip[1]+(bite?1.56:-.88)*thick-arc*air*.26];
  const degrees=bite?(-fwd*edenClamp99(dy/Math.max(25,reach)*-30,-17,16)):(-arc*39+(post?l*9:0));
  const k=scale*(bite?1+(fresh?.12:.23)*u:1+.22*u),radians=degrees*Math.PI/180;
  // Finish the neck beneath the cheek instead of drawing across the fang.
  const end=fresh&&bite?[tip[0]+k*(93*Math.cos(radians)-32*Math.sin(radians)),tip[1]+k*(93*Math.sin(radians)+32*Math.cos(radians))]:tip;
  const d=(off=0)=>'M'+root[0]+' '+(root[1]+off)+'C'+c1[0]+' '+(c1[1]+off)+' '+c2[0]+' '+(c2[1]+off)+' '+end[0]+' '+(end[1]+off);
  hull.setAttribute('d',d());belly.setAttribute('d',d(thick*.04));back.setAttribute('d',d(-thick*.085));keel.setAttribute('d',d(-thick*.15));keel.setAttribute('opacity','.4');
  const count=Math.min(flecks.length,Math.max(8,Math.floor(reach/(thick*.40))+1));
  for(let i=0;i<flecks.length;i++){const q=flecks[i];if(i>=count){q.setAttribute('d','');continue;}
   const z=(i+.5)/count,px=bez(root[0],c1[0],c2[0],end[0],z),py=bez(root[1],c1[1],c2[1],end[1],z);
   q.setAttribute('fill',i%3?(dark?'#584f4c':'#687e4e'):(dark?'#78624f':'#7c945c'));q.setAttribute('d','M'+(px-thick*.22)+' '+(py-thick*.21)+'q'+(thick*.17)+' '+(-thick*.18)+' '+(thick*.40)+' '+(-thick*.07)+'q'+(-thick*.05)+' '+(thick*.26)+' '+(-thick*.22)+' '+(thick*.25));
  }
  pivot.setAttribute('transform','translate('+tip.join(' ')+') rotate('+degrees+') scale('+k+')');
  face.setAttribute('transform',bite?(fresh?'translate(-337 -344)':'translate(-330 -453)'):'translate(-524 -966)');
  if(bite){const jaw=copy.querySelector('.edenRigJaw92');if(jaw){
    if(fresh&&serpentTiles127[dark?18:17]?.jaw)jaw.setAttribute('transform','rotate('+(post?15*l:-12*l)+' 412 284)')
    else jaw.setAttribute('transform','rotate('+(post?23*l:-16*l)+' 373 459)')
   }}
 }
 return {show,close(){rig.removeAttribute('data-extension99');wrap.remove()}};
}
