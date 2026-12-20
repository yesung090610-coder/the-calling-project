// Genesis supplies the setting. These opponents are explicitly game metaphors.
const eden82=f=>[1,2,3,4].includes(f?.eden82)&&f.mode==='story'&&f.chapter===0
const edenSwarm83=f=>eden82(f)&&f.eden82>=2&&([1,2].includes(f.front44?.wave)||edenMinor106(f)&&f.front44?.wave===3)
const edenFrontSlots83=[1,2,3],edenRearSlots83=[4,5,6]
const edenLabels83=[null,['곁뿌리','굽은 뿌리','돋은 뿌리','가는 뿌리','매듭뿌리','엉킨 덩굴'],['그늘 잎','메아리 씨앗','가시 잎','먼 속삭임','푸른 꽃눈','숨은 꽃눈']]
const edenFoe82=(f,k)=>k&&edenV84(f)&&(edenSwarm83(f)||edenFinalSix108(f))?speciesNames122[species122(f,k)-9]+' '+String.fromCharCode(65+(k-1)%3):k?(edenSwarm83(f)?edenV84(f)?edenNames84:edenLabels83:edenWaveNames82)[edenKitWave107(f)][k-1]:edenLabels82[f.front44.wave]
const edenFront82=['에덴의 동쪽','얽힌 뿌리','잎새의 속삭임','뿌리 흔들기','cut','속삭임','seal','#a6ddac','leaf']
const edenRival82=['에덴의 뱀','유혹의 메아리','창세기 3:1–6','#e5b879',[3,4,3,4],'여자에게 금지된 열매를 먹도록 유혹한 뱀 · 전투는 게임 각색']
const edenPhase82=['깊어지는 유혹','유혹의 메아리','rose',2,'후열 우선','#e9b675']
const edenLabels82=['','얽힌 뿌리','잎새의 속삭임','에덴의 뱀']
const edenWaveNames82=[null,['곁뿌리','굽은 뿌리','가는 뿌리','매듭뿌리'],['그늘 잎','메아리 씨앗','먼 속삭임','남은 잎'],['그림자 비늘','허물 조각','감긴 꼬리','빛바랜 허물','가시 엉겅퀴']]
function edenThreat82(f){
 const w=f.front44.wave,t=waveTurn44(f);if(w===1)return false
 return w===2?t%2===1:secondPhase(f)?(f.turn-phaseStart35(f))%2===0:t%3===1
}
function edenAnchor82(f){
 if(edenSwarm83(f)){const order=edenKitWave107(f)===2?(Math.floor(waveTurn44(f)/2)%2?[3,2,1,6,5,4]:[2,3,1,5,6,4]):[1,2,3,4,5,6];return order.find(k=>canAim32(f,k))??0}
 return (edenFinalSix108(f)?[1,2,3,4,5,0]:f.front44.wave===2?[2,1,3,4,0]:[1,2,3,4,0]).find(k=>canAim32(f,k))??0
}
function edenIntent82(f,muted){
 if(edenV84(f))return edenIntent84(f,muted);
 const w=f.front44.wave,prime=edenThreat82(f),special=prime&&!muted&&!f.silence&&!threatened35(f,'silence'),anchor=edenAnchor82(f)
 const plain=['','흙 밀기','잎 스침','뱀의 스침'][w],name=special?(w===2?'속삭임':'유혹의 메아리'):plain,art=special?(w===2?'seal':'rose'):'cut'
 return {special,name,art,projectile:art,hits:special?2:1,tip:special?(w===2?'게이지 최다 우선':'후열 우선'):'전열 우선',edenAnchor:anchor}
}
function edenPower82(f){if(edenV84(f))return edenPower84(f);const w=f.front44.wave;return (edenSwarm83(f)?1+(w===2&&size30()>1?1:0)+(size30()>2&&escortPower(f)>2?1:0):[0,2,3,4][w]+Math.min(2,escortPower(f))+(secondPhase(f)?2:0))+(intent31(f).special?(w===2?3:5):0)}
function edenCounter82(f,planned,strikes,skill,reply,tags){
 if(edenV84(f))return edenCut84(f,planned,strikes,skill,reply,tags);
 if(!planned.special)return reply
 const anchor=planned.edenAnchor
 if(!strikes.some(h=>h.k===anchor&&h.damage>0))return reply
 // In the second encounter any direct hit reads the tell; the finale costs a charged skill.
 if(f.front44.wave===2||skill){tags.push('예고 차단');planned.edenCut=true;return Math.max(0,reply-(f.front44.wave===2?3:5))}
 return reply
}
function edenGuide82(f){
 if(edenV84(f))return edenGuide84(f);
 if(!f.hp||!f.enemy)return '';const w=f.front44.wave,m=intent31(f),k=m.edenAnchor||0,label=edenFoe82(f,k)
 const tip=w===1?(escortPower(f)?(edenSwarm83(f)?shield32(f)?'전열 뿌리 3곳을 모두 걷어 내면 후열이 열린다.':'전열 돌파! 후열 뿌리 3곳을 마저 정리하자.':'앞의 뿌리를 먼저 걷어 내면 안쪽이 열린다.'):'평타로 다음 전투에 쓸 스킬을 충전하자.'):m.special?(w===2?'지금 '+label+'에 평타나 공격 스킬을 맞히면 추가 피해를 막는다.':'지금 '+label+'에 공격 스킬을 맞히면 메아리의 추가 피해를 막는다.'):(w===2?'잎이 떨리면 빛나는 표적에 평타를 맞히자.':'평타로 충전하거나 광역기로 길을 열자. 메아리는 공격 스킬로 끊는다.')
 return '<div class="edenGuide82'+(m.special?' alert82':'')+'"><b>'+(m.special?'반격 예고':w===1?'길 읽기':w===2?'소리 읽기':'스킬 선택')+'</b><span>'+tip+'</span></div>'
}
function edenMarked82(f,k){return eden82(f)&&f.hp>0&&f.enemy>0&&(edenV84(f)?['rain','gaze','fruit'].includes(intent31(f).edenPattern84):intent31(f).special)&&edenAnchor82(f)===k}
function edenIntro82(){return '<div class="intel30"><strong>에덴동산 · 맡겨진 동산</strong><span>창 2:15 · 하나님은 사람에게 동산을 가꾸고 지키도록 맡기셨어.</span><span>창 3:1–7 · 여자는 뱀의 유혹을 받고 금지된 열매를 먹었어. 남자도 그 열매를 먹었어.</span><small>열매를 먹은 뒤의 동산을 무대로 삼았어. 가시덤불·엉겅퀴와의 전투, 에덴의 뱀과의 보스전은 게임 각색이야.</small></div>'}
function edenScene82(f){if(edenV84(f))return garden122(f);const w=edenKitWave107(f);return '<svg class="edenScene82" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="edenWash82" x2="1" y2="1"><stop stop-color="'+['','#38654d','#324d56','#41364c'][w]+'" stop-opacity=".62"/><stop offset=".72" stop-color="#214b3d" stop-opacity=".1"/></linearGradient></defs><rect width="1000" height="400" fill="url(#edenWash82)"/><path d="M0 50Q150 130 253 0M1000 28Q876 118 797 0M0 17Q53 67 79 173" fill="none" stroke="#182e2a" stroke-width="9"/>'+Array.from({length:19},(_,i)=>{const x=i<10?i*22:1004-(i-10)*23,y=10+Math.sin(i*.43)*28;return '<path d="M'+x+' '+y+'q-14 9 -2 29q14-12 2-29" fill="'+(i%3?'#344b3b':'#5f8053')+'"/>'}).join('')+'<path d="M0 371Q198 325 385 360T1000 341" fill="none" stroke="#c1b774" stroke-opacity=".34" stroke-width="2"/></svg>'}
// Canvas-space masks keep the uploaded art intact; only the exposed neck, jaw and tip are articulated.
// Joint coordinates follow the 1024-square serpent drawing. Only the fork
// outside the mouth is replaced, leaving the inside attached to the lower jaw.
function serpentDetails120(){
 return `<g class="iris120" aria-hidden="true">
 <ellipse cx="326" cy="420" rx="11" ry="10" fill="#ff8325" stroke="#321510" stroke-width="2"/>
 <ellipse cx="326" cy="420" rx="7.5" ry="9" fill="#ffdf69"/>
 <g class="look120"><path d="M326 411 Q319 419 326 429 Q332 420 326 411" fill="#160e1e"/><circle cx="323" cy="416" r="2.3" fill="#fffce2"/></g></g>`
}
function tongue120(){
 return `<g class="tongue120" aria-hidden="true">
 <path d="M303 513 C280 525 261 501 235 530 Q216 551 188 544 Q220 559 244 539 Q236 551 232 580 Q245 573 254 547 C264 521 284 538 304 521Z" stroke="#330e1a" stroke-width="4" fill="#b63a38"/>
 <path d="M300 516 Q258 511 244 530 L220 545 M244 530 L238 553" fill="none" stroke="#ff9270" stroke-width="3" stroke-linecap="round"/></g>`
}
function scales120(){
 const chain=[[407,688,-54],[438,651,-34],[480,629,-24],[524,615,-18],[570,602,-19],[614,585,-26],[650,562,-39],[680,531,-55],[687,490,-84]]
 return '<g class="coil120" aria-hidden="true">'+chain.map(([x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><g class="plate120" style="--joint:${i}"><path d="M-22 0Q-7-15 19-9Q13 8 0 11Z" fill="#739454" stroke="#304734" stroke-width="3"/><path d="M-17 -2Q-6 -11 14 -8" fill="none" stroke="#fff6b5" stroke-width="4"/></g></g>`).join('')+'</g>'
}
function edenSerpentRig92(label){
 const id='eden-rig92',src='eden-serpent92.webp';
 const moving='M455 295 L537 326 Q518 397 430 446 L400 463 Q364 514 329 555 L266 574 L179 595 L180 518 Q206 495 245 488 L217 467 L207 423 Q232 379 330 379 Q397 378 418 357 Q439 333 455 295Z';
 const neck='M454 285 L544 321 Q526 401 430 451 L394 461 L363 413 Q398 383 421 356 Q444 323 454 285Z';
 const head='M195 412 Q218 369 330 370 L418 373 L444 398 L433 448 L390 467 L362 473 L342 497 L271 498 L210 484Z';
 const jaw='M388 447 Q380 482 341 527 Q311 569 264 564 Q224 580 197 580 L181 551 Q201 506 253 499 L288 496 Q324 482 355 451Z';
 const tail='M585 941 Q622 929 644 920 L638 962 Q596 988 537 999 L491 983 L491 961 Z';
 const tip='M577 941 Q617 930 650 912 L647 967 Q600 996 537 1006 L483 990 L483 953Z';
 const layer=(name,path)=>`<clipPath id="${id}-${name}"><path d="${path}"/></clipPath>`;
 const raster='<image href="'+src+'" width="1024" height="1024"/>';
 const draw=(name,cls)=>`<g class="${cls}" clip-path="url(#${id}-${name})">${raster}</g>`;
 return `<svg class="edenArt82 edenSerpentRig92" viewBox="95 0 875 1024" role="img" aria-label="${label}"><defs>
 <mask id="${id}-base" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill="white"/><path d="${moving} ${tail}" fill="black"/></mask>
 <mask id="${id}-mouth-top" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill="white"/><path d="M389 448 Q380 479 339 518 Q302 564 265 564 L198 574 L181 547 Q206 505 261 503 L288 500 Q332 481 353 455Z" fill="black"/></mask>
 ${layer('coil','M415 702 Q430 641 536 608 Q657 576 688 515 Q685 581 584 624 Q455 659 437 736 Z')}${layer('neck',neck)}${layer('head',head)}${layer('jaw',jaw)}${layer('tail',tip)}</defs>
 <g mask="url(#${id}-base)" class="edenRigBase92">${raster}</g>
 <g class="scar121" aria-hidden="true"><circle cx="425" cy="170" r="19" fill="#cc2432" fill-opacity=".48" stroke="#ffaf68" stroke-width="3"/><path d="M418 154l9 12 -7 5 12 14" fill="none" stroke="#fff0ac" stroke-width="4"/></g>
 <g class="breath120">${draw('coil','coilSkin120')}${scales120()}</g>${edenScales99('trunk')}
 ${draw('tail','edenRigTail92')}
 <g class="edenRigNeck92">${draw('neck','edenRigNeckSkin92')}${edenScales99('neck')}
 <g class="edenRigFace92">
 <path class="edenRigMouth92" d="M254 454 Q322 460 376 451 Q348 492 328 519 Q306 538 287 510 Q269 479 254 454Z" fill="#38191f"/>
 <g class="edenRigJaw92"><g clip-path="url(#${id}-jaw)"><svg x="284" y="0" width="740" height="1024" viewBox="284 0 740 1024" overflow="hidden">${raster}</svg></g>${tongue120()}</g><g mask="url(#${id}-mouth-top)">${draw('head','edenRigFaceSkin92')}</g>
 ${edenScales99('head')}${edenViperEye99()}<ellipse class="edenRigEye92" cx="326" cy="420" rx="5" ry="7" fill="#ffcc66" opacity="0"/>${serpentDetails120()}
 </g></g></svg>`;
}
function edenArt82(f,k=0){
 if(edenV84(f)&&k&&(edenSwarm83(f)||edenFinalSix108(f)))return plant122(f,k)
 if(edenKit93(f)&&!k)return serpent122(edenFoe82(f,k))
 if(edenV84(f)&&(edenSwarm83(f)&&k||edenFinalSix108(f)&&k===5))return edenPlant84(f,k,edenFoe82(f,k));
 if(edenV84(f)&&!k&&!edenSwarm83(f)&&f.front44.wave===3)return edenSerpentRig92(edenFoe82(f,k));
 const w=f.front44.wave,serpent=!k&&w===3,seed=w===2,mark=edenMarked82(f,k),label=edenFoe82(f,k),id=`ed83-${w}-${k}`,ink=mark?'#ffd887':seed?'#e3c8df':'#c5e395';
 const paint=(key,from,mid,to)=>`<linearGradient id="${id}-${key}" x2=".88" y2="1"><stop stop-color="${from}"/><stop offset=".46" stop-color="${mid}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;
 const defs=`<defs>${paint('bark','#92a764','#5c5839','#2a2524')}${paint('leaf',ink,seed?'#747e69':'#668c4f','#294537')}${paint('scale','#d9c783','#6c8050','#303443')}${paint('belly','#f6d58f','#b29356','#68543c')}</defs>`;
 const leaf=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0Q-14-9-6-23 8-18 10-12 9-4 0 0Z" fill="url(#${id}-leaf)" stroke="#293d37" stroke-width="1.2"/><path d="M0 0Q2-9-6-23M0-7l-5-3m6 0 4-5" fill="none" stroke="${ink}" stroke-opacity=".64" stroke-width="1"/></g>`;
 let art;
 if(serpent){
  const intent=intent31(f),raised=intent.special,tempt=intent.edenPattern84==='gaze',body='M87 89C115 82 99 67 66 74C33 82 17 74 32 63C47 50 99 59 101 79C103 100 49 105 27 87C7 70 23 57 43 53C66 47 78 58 78 71';
  const scales=Array.from({length:14},(_,i)=>{const x=38+(i%7)*8,y=(i<7?89:94)+Math.sin(i%7*.72)*3;return `<path d="M${x} ${y}q3-4 6 0-3 4-6 0" fill="none" stroke="#ead39a" stroke-opacity=".54" stroke-width="1.2"/>`}).join('');
  art=`<g${edenV84(f)?' class="edenCoil84'+(intent.edenPattern84==='coil'?' poised84':'')+'"':''}><path d="${body}" fill="none" stroke="#172923" stroke-width="22" stroke-linecap="round"/><path d="${body}" fill="none" stroke="url(#${id}-scale)" stroke-width="17" stroke-linecap="round"/><path d="M25 72Q31 62 49 61M39 93Q69 108 93 91M63 77Q90 69 98 79" fill="none" stroke="#b4bb73" stroke-width="2.8" opacity=".72"/>${scales}</g><g class="edenHead83${raised?' raised83':''}${tempt?' eye84':''}"><path d="M77 79C84 57 72 48 63 40Q54 31 57 20L46 30Q46 44 58 54Q67 65 57 78Z" fill="url(#${id}-scale)" stroke="#263834" stroke-width="2.5"/><path d="M60 52Q71 67 63 77L73 79Q80 63 67 49L57 35Z" fill="url(#${id}-belly)"/><path d="M64 56l7-3m-4 9 8-2m-7 7 8-1m-9 7 8 1" stroke="#806540" stroke-width="1.5"/><path d="M61 18Q53 9 40 12L31 16 18 21Q18 27 25 29L35 30 28 34Q43 39 54 32L63 25Z" fill="url(#${id}-scale)" stroke="#202e2a" stroke-width="2.5"/><path d="M23 27q21 3 32-6M37 32l4-4m7 3 4-5" stroke="#433a31" fill="none" stroke-width="1.4"/><path d="M26 28Q16 30 8 35m8-4-7-1m7 1-2 5" fill="none" stroke="#d1877b" stroke-linecap="round" stroke-width="1.9"/><path d="M34 20Q39 16 45 19L44 23Q39 26 34 20Z" fill="#fbd374" stroke="#4f3f28" stroke-width="1.1"/><path d="M40 18.5v5" stroke="#2d2424" stroke-width="2"/><circle cx="37" cy="19.6" r=".9" fill="#fff0ba"/>${tempt?'<circle class="edenEye84" cx="40" cy="21" r="5.5" fill="none" stroke="#edbefb" stroke-width="1.8"/>':''}</g>`;
 }else if(seed){
  art=`<g class="edenSeed83"><path d="M60 93Q53 70 57 55T67 30M60 78Q43 64 24 55M60 66Q73 51 96 47" fill="none" stroke="url(#${id}-bark)" stroke-width="6"/>${leaf(29,61,-54,1.02)}${leaf(53,68,-27,.87)}${leaf(83,50,56,1.14)}${leaf(70,39,33,.79)}<path d="M47 55Q43 30 62 23Q81 33 74 54Q64 70 47 55Z" fill="url(#${id}-leaf)" stroke="#3b5146" stroke-width="2"/><path d="M50 48Q61 33 71 47Q73 55 63 60Q53 60 50 48Z" fill="${mark?'#ffeabd':'#daca99'}"/><path d="M54 49Q62 42 68 48M60 55l5 1" fill="none" stroke="#766377" stroke-width="1.4"/><path d="M57 87q-17-8-29 3m28-9q20-11 37 5" stroke="#505539" stroke-width="2.5" fill="none"/></g>`;
 }else{
  const br='M11 86Q30 52 52 72Q65 86 99 72M26 77Q26 56 41 46Q54 36 49 19M49 77Q64 52 82 56Q93 57 94 37M71 78Q80 61 101 68M41 75Q42 63 37 58';
  const bark=Array.from({length:11},(_,i)=>{const x=18+i*6,y=77+Math.sin(i*.69)*6;return `<path d="M${x} ${y}q3-4 6-2" fill="none" stroke="#c0a16b" stroke-opacity=".65" stroke-width="1.15"/>`}).join('');
  art=`<g class="edenVine83"><path d="M47 75q-24 18-43 17M67 76q23 20 48 11M29 68q-19 10-25-3 5-9 10-2M89 65q12-3 15-15 2-8 8-4" fill="none" stroke="#364a31" stroke-linecap="round" stroke-width="3.2"/><path d="${br}" fill="none" stroke="#252b29" stroke-linecap="round" stroke-width="13"/><path d="${br}" fill="none" stroke="url(#${id}-bark)" stroke-linecap="round" stroke-width="10"/>${bark}<path d="M45 71q10 5 15-4m18-12q8 1 15-4M41 43q8-6 8-12" fill="none" stroke="#d7c594" stroke-width="2.4" stroke-opacity=".61"/>${leaf(44,42,-44,1.07)}${leaf(52,34,23,.75)}${leaf(82,58,-25,.67)}${leaf(95,44,45,.91)}${leaf(23,73,-61,.8)}${leaf(102,69,79,.69)}<circle cx="39" cy="49" r="2" fill="${ink}"/><circle cx="86" cy="55" r="1.5" fill="${ink}"/></g>`;
 }
 return `<svg class="edenArt82${serpent?'':' bramble116'}" viewBox="0 0 120 112" role="img" aria-label="${label}">${defs}<ellipse cx="60" cy="98" rx="51" ry="11" fill="#142521" opacity=".49"/>${art}</svg>`;
}
function edenSpark83(stage,unit,pace,kind){
 if(!unit?.isConnected||typeof unit.animate!=='function')return;
 const a=stage.getBoundingClientRect(),b=unit.getBoundingClientRect();if(!a.width||!b.width)return;
 const x=b.left+b.width*.5-a.left,y=b.top+b.height*.55-a.top,wrap=document.createElement('i');
 wrap.className='edenBurst83';wrap.setAttribute('aria-hidden','true');stage.append(wrap);
 const gold=kind==='break',wave=kind==='whisper',vine=kind==='leaf',tone=gold?'#ffe195':wave?'#e0b6ff':vine?'#b0d67e':'#eba873',n=gold?10:wave?9:7;
 for(let k=0;k<n;k++){
  const p=document.createElement('i'),rad=k*2.39996,r=(k%3+1)*7+(gold?20:wave?17:10),dx=Math.cos(rad)*r,dy=Math.sin(rad)*r-10;
  p.style.cssText=`left:${x}px;top:${y}px;width:${4+k%3*2}px;height:${8+k%3*2}px;background:${tone};border-radius:${vine?'95% 0 95% 0':gold?'0 60% 0 70%':'50%'};box-shadow:0 0 4px ${tone}`;
  wrap.append(p);p.animate([{opacity:0,transform:'translate(-50%,-50%) scale(.42)'},{opacity:.9,offset:.18},{opacity:0,transform:`translate(${dx}px,${dy}px) rotate(${k*81}deg) scale(.25)`}],{duration:(370+k%3*65)/pace,fill:'both',easing:'ease-out'});
 }
 if(gold||wave){const ring=document.createElement('b');ring.style.cssText=`left:${x-16}px;top:${y-10}px;width:32px;height:20px;border:2px ${gold?'dashed':'solid'} ${tone};border-radius:50%;box-shadow:0 0 8px ${tone}`;wrap.append(ring);ring.animate([{opacity:.88,transform:'scale(.6)'},{opacity:0,transform:`scale(${gold?2.7:2}) rotate(${gold?36:0}deg)`}],{duration:480/pace,fill:'both'});}
 setTimeout(()=>wrap.remove(),550/pace);
}
function edenRecoil83(unit,pace,cut=false){
 const vine=unit?.querySelector('.edenVine83,.edenSeed83,.edenTendril84,.edenThistle84'),head=unit?.querySelector('.edenHead83'),part=vine||head;
 if(!part?.animate)return;
 if(cut)unit.querySelector('.edenCoil84')?.animate?.([{transform:'none'},{transform:'translate(4px,3px) scale(.87,.9)',offset:.32},{transform:'translate(-1px,0) scale(1.02,1)',offset:.75},{transform:'none'}],{duration:455/pace,delay:55/pace,easing:'ease-out'});
 part.animate([{transform:'none'},{transform:cut?'translate(5px,3px) rotate(23deg)':head?'translate(4px,2px) rotate(12deg)':'skewX(17deg) scaleY(.8)',offset:.24},{transform:head?'rotate(-5deg)':'skewX(-8deg)',offset:.59},{transform:'none'}],{duration:(cut?510:380)/pace,easing:'ease-out'});
}
function edenRetort83(stage,major,target,f,move,pace,later,hit,number,shake){
 if(move.stopped)return;
 const source=edenSwarm83(f)?stage.querySelector(`[data-enemy="${move.blows.find(b=>b.loss)?.k||move.edenAnchor}"]`)||major:major;
 const head=source?.querySelector('.edenHead83'),actor=head||source?.querySelector('.edenVine83,.edenSeed83'),strong=move.special&&!move.edenCut;
 const at=strong?620:335;
 actor?.animate?.([{transform:'none'},{transform:head?'translate(5px,0) rotate(16deg) scaleY(1.1)':'translate(1px,-3px) scaleY(1.1)',offset:.36},{transform:head?'translate(-9px,1px) rotate(-14deg)':'skewX(-14deg)',offset:.7},{transform:'none'}],{duration:(at+160)/pace,easing:'ease-in-out'});
 if(strong)edenSpark83(stage,source,pace,'whisper');
 later(at,()=>{ if(!hit)return;edenSpark83(stage,target,pace,strong?'whisper':'rust');number(target,'−'+hit,'#ffa88a');shake(target); });
}
