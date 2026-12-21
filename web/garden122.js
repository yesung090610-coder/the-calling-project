// Pure stage mapping, no changes to the save format or encounter mechanics.
function gardenState122(f){
 const n=edenStageNumber106(f),boss=n===10&&f.front44.wave===3
 const won=boss&&f.enemy===0&&f.hp!==0, dark=boss&&edenDusk96(f)
 const value=[0,0,10,20,30,45,55,65,75,90,100][n]
 return {n,boss,won,dark,level:won?0:value,plate:boss?6:n<=2?1:n<=4?2:n<=6?3:n<=8?4:5}
}
function garden122(f){
 const {n,boss,won,level,plate}=gardenState122(f)
 const name=['','생명의 초원','이상 징후','타락의 시작','금단의 숲','타락한 낙원','선악과의 나무'][plate]
 const img=(i,cls)=>`<img class="${cls}" alt="" draggable="false" src="/${i==='meadow'?'meadow149':'garden122-'+i}.webp">`
 return `<div class="edenScene82 garden122 gardenArt${plate} ${won?'restored122':''}" data-stage="${n}" data-breeze="${won?1:f.front44.wave}"${boss?' data-eden-finale128':''} style="--blight:${level/100};--shade:${[2,0,5,1,6,1,6,1,7,3,0][n]/100}" aria-hidden="true">
 ${img(n===1?'meadow':plate,'land122')}${boss?img(7,'night122')+img(8,'dawn122'):''}
 <div class="veil122"></div>${boss?gardenFissures128():''}
 <div class="motes122">${Array.from({length:12},(_,i)=>`<i class="${i===0?'sun147':i===1?'shade147':i===2?'haze147':i<7?'leaf147':'spark147'}" style="--x:${(i*37+7)%100}%;--y:${(i*53+15)%85}%;--period:${6+(i*7%11)*.58}s;animation-delay:-${i*1.37}s"></i>`).join('')}</div>
 </div><span class="gauge122 ${won?'pure122':''}">${won?'낙원의 회복':name}　<b>${won?'정화 완료':'타락도 '+level+'%'}</b></span>`
}
function species122(f,k){
 const n=edenStageNumber106(f),wave=f.front44.wave
 if(n===5&&wave===3&&k===2)return 16
 if(n>=4&&n<10&&wave===2&&k===2)return 15
 return (k>=4?12:9)+(n>=7?2:n>=4?1:0)
}
const speciesNames122=['어린 가시덩굴','독성 가시덩굴','심연의 포식 덩굴','어린 엉겅퀴','맹독 엉겅퀴','심연의 개화','가시목','타락한 숲의 수호자']
function plant122(f,k){
 const type=species122(f,k),name=speciesNames122[type-9],rear=k>=4,id='plant122-'+k
 const white=type===12||type===16
 // Key the near-white matte of the two supplied opaque sprites in the renderer.
 const key=white?`<feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -2.4 -2.4 -2.4 6.85 0"/>`:'<feComponentTransfer><feFuncA type="linear" slope="1.28" intercept="-.24"/></feComponentTransfer>'
 const original=`<image href="/garden122-${type}.webp" x="4" y="0" width="112" height="112" filter="url(#${id})"/>`
 // Keep the exact rooted sprite below the calyx throughout the cast.
 const art=type===12?`<defs>
 <clipPath id="${id}-stem"><path d="M4 49H61L65 45H70L77 36H116V112H4Z"/></clipPath>
 <clipPath id="${id}-head"><path d="M4 0H116V36H77L70 45H65L61 49H4Z"/></clipPath>
 <filter id="${id}-alpha"><feComponentTransfer><feFuncA type="linear" slope="1.28" intercept="-.24"/></feComponentTransfer></filter></defs>
 <g clip-path="url(#${id}-stem)">${original}</g>
 <g clip-path="url(#${id}-head)">
 <g class="rest124">${original}</g>
 <image class="bud124" opacity="0" href="/bud124.webp" x="4" width="112" height="112" filter="url(#${id})"/>
 <image class="open124" opacity="0" href="/open124.webp" x="4" width="112" height="112" filter="url(#${id}-alpha)"/>
 </g>`:type===13&&typeof venomRig127==="function"?venomRig127(id,original):original
 const core={9:[60,62,'#ffdf67'],10:[60,62,'#e582ff'],11:[63,61,'#ff443b'],12:[48,28,'#ffe474'],13:[47,28,'#e783ff'],14:[50,31,'#ff5d54'],15:[68,59,'#ffdc70'],16:[60,62,'#ffd46d']}[type]
 const [x,y,tint]=core
 const hot=`<circle cx="${x}" cy="${y}" r="10" class="pulse122" fill="url(#${id}-light)"/>`
 const anchor=rear?`<g class="edenFlower84"><g><circle cx="${x}" cy="${y}" r="5" fill="transparent"/></g></g>`:''
 return `<svg data-form="${type}" class="edenArt82 bramble116 plant122 type${type} ${rear?'edenRearArt84':'edenFrontArt84'}" viewBox="0 0 120 112" role="img" aria-label="${name}"><title>${name}</title>
 <defs><filter id="${id}" color-interpolation-filters="sRGB">${key}</filter><radialGradient id="${id}-light"><stop stop-color="#fff9d1"/><stop offset=".34" stop-color="${tint}" stop-opacity=".75"/><stop offset="1" stop-color="${tint}" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="60" cy="99" rx="42" ry="6" fill="#15111b" opacity=".43"/>
 <g class="${rear?'edenThistle84':'edenTendril84'}"><g class="grow122" style="--period:${(rear?4.2:3.1)+(k*7%5)*.27}s;--lag:-${k*.78}s">${art}${hot}</g>${anchor}</g></svg>`
}
// Painted in the same 1344 × 756 coordinates as the day/night orchard texture.
function gardenFissures128(){
 const roots=[
  'M791 257l-11 22-16 14-8 20-26 7-15 17-34 6-25 13-21 2-19 13-23 5',
  'M722 330l-19 19-7 19-20 10-12 18-9 6-8 17',
  'M681 344l-18-1-24-11-18 3-13 11-27 1-20 9-22 1-21 15',
  'M621 372l-18 17-26 4-11 11-33 8-17 10-24 5',
  'M787 290l21 13 7 14 18 9 17 19 21 4 13 17 21 6 14 15 26 5',
  'M854 345l-7 21-15 9-8 17-22 12-16 16-36 8',
  'M919 386l21 15 17 3 23 18 24 8 20 15 28 5 15 10 40 2',
  'M993 427l-11 18 11 13 16 9-1 18',
 ];
 const line=(d,i)=>'<path d="'+d+'" pathLength="1" style="--fork128:'+i+'"/>';
 return '<svg class="edenFissures128" viewBox="0 0 1344 756" preserveAspectRatio="none" aria-hidden="true" fill="none"><defs><linearGradient id="edenFaultInk128" gradientUnits="userSpaceOnUse" x1="820" y1="239" x2="835" y2="486"><stop stop-color="#ffc187"/><stop offset=".46" stop-color="#ff8a55"/><stop offset="1" stop-color="#bb392e"/></linearGradient></defs><g class="edenFaultHalo128">'+roots.map(line).join('')+'</g><g class="edenFaultCore128">'+roots.map(line).join('')+'</g></svg>';
}
// Preserve the existing neck, jaw, eye, tail and attack hooks. The new
// drawing is square and aligned across both phases.
function serpentParts122(){
 return {
  head:'M200 87H382L516 192 451 291 406 308 342 347 200 365Z',
  jaw:'M255 460V359L321 354 352 310 400 280 448 268 460 450Z',
  tail:'M382 960L525 884 600 883 728 872 790 876 830 955 383 1000Z'
 }
}
function serpent122(label){
 const parts=serpentParts122()
 if(typeof prepareSerpent127==='function')prepareSerpent127()
 const day='<image width="1024" height="1024" href="/garden122-17.webp"/>'
 const night='<image class="fallen122" width="1024" height="1024" href="/garden122-18.webp"/>'
 const img=day+night
 const part=k=>`<g clip-path="url(#serpent122-${k})">${img}</g>`
 return `<svg class="edenArt82 edenSerpentRig92 serpent122" viewBox="0 0 1024 1024" role="img" aria-label="${label}">
 <defs>${Object.entries(parts).map(([k,d])=>`<clipPath id="serpent122-${k}"><path d="${d}"/></clipPath>`).join('')}
 <linearGradient id="edenCoalFall128" x1="0%" x2="0%" y1="0%" y2="100%"><stop offset=".86" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
 <mask id="edenCoilFall128" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect class="edenCoalEdge128" x="0" y="-140" width="1024" height="1380" fill="url(#edenCoalFall128)"/></mask>
 <mask id="body122" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill="white"/>${Object.values(parts).map(d=>`<path d="${d}" fill="black"/>`).join('')}</mask></defs>
 <g mask="url(#body122)">${day}<g class="edenBody128" mask="url(#edenCoilFall128)">${night}</g></g>
 <g class="edenRigTail92">${part('tail')}</g>
 <g class="edenRigNeck92"><g class="edenRigFace92">
 <g class="edenRigJaw92">${part('jaw')}</g>${part('head')}
 <g class="iris120"><ellipse class="edenIris128" cx="357" cy="246" rx="10" ry="11" fill="#ffcf42"/><g class="look120"><path d="M357 235q-6 10 0 22q6 -10 0 -22" fill="#1c0a0b"/><circle cx="354" cy="241" r="2.7" fill="white"/></g></g>
 </g></g></svg>`
}
