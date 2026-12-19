
// Art, telegraph, targeting and number of impacts share one attack definition.
const arts31=[
 ['창 찌르기','spear','전열 우선',1],
 ['채찍질','wheel','전열 돌진',2],
 ['단검 베기','seal','게이지 최다 우선',1],
 ['독침','rose','후열 기습',3],
 ['불씨','fire','체력 최다 집중',3],
 ['검격','crown','체력 최저 처형',2],
 ['투창','stone','전열 집중 포격',3],
 ['활쏘기','arrow','후열 연사',3],
 ['철검 베기','iron','전열 연속 충돌',2],
 ['기병 참격','flag','게이지 최다 추격',2]
]
function intent31(f,muted=false){
 muted=muted||silenced46(f)
 if(eden82(f))return edenIntent82(f,muted)
 if(preBoss43(f))return siegeIntent43(f,muted)
 if(beforeFinal44(f))return intent44(f,muted)
 if(giant47(f))return giantMove47(f,muted)
 if(!muted&&!threatened35(f,'silence')&&phaseSpecial35(f)){
  const [,name,art,hits,tip]=phase35(f)
  return {special:true,art,projectile:art,name,tip,hits}
 }
 const special=!muted&&!threatened35(f,'silence')&&(dungeon26(f)?waveTurn44(f)%3===2:previewDamage(f)>=10)
 const alt=dungeon26(f)&&({1:['화살','arrow','화살비',3],2:['물어뜯기','claw','세 갈래 발톱',3],5:['모래바람','sand','회오리',3]})[f.depth]
 const [basic,art,tip,hits]=alt||arts31[f.i]
 return {special,art:special?art:'cut',projectile:special?art:alt?['arrow','claw','sand'][[1,2,5].indexOf(f.depth)]:['spear','cut','cut','arrow','fire','cut','spear','arrow','cut','cut'][f.i],name:special?rival(f)[1]:basic,tip:special?tip:'평타',hits:special?hits:1}
}
function focus31(f,live,front){
 const {special,art,edenPattern84}=intent31(f)
 const back=live.filter(i=>!front.includes(i))
 if(edenPattern84==='dart')return back[0]
 if(!special)return
 if(['rose','arrow'].includes(art))return back[0]
 if(['spear','wheel','stone','iron','claw','sand'].includes(art))return front[f.turn%front.length]
 if(['flag','seal'].includes(art))return live.slice().sort((a,b)=>meter25(f,b)-meter25(f,a))[0]
 if(art==='fire'||art==='crown')return live.slice().sort((a,b)=>(art==='fire'?-1:1)*(f.field.hp[a]-f.field.hp[b]))[0]
}
function tell31(f){
 const a=intent31(f)
 return `<b class="${a.special?'warn31':''}">${a.special?`<svg class="warnArt40" viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" d="${glyph31[a.art]||glyph31.cut}"/></svg> 전용기 · `:'평타 · '}${a.name}${a.hits>1?' ×'+a.hits:''}</b>`
}
function blows31(f,move,total){
 const guards=f.field.escorts.flatMap((hp,n)=>hp&&f.army?[n+1]:[])
 const per=(f.turn+1)%4===0?3:1
 let left=total
 const hits=guards.map(k=>{
  const loss=Math.min(f.army&&Object.hasOwn(f.army,'elite36')?guardPower36(f,k):per,Math.max(0,left-1));left-=loss
  return {k,loss}
 })
 for(let i=0;i<move.hits;i++)hits.push({k:0,loss:Math.floor((i+1)*left/move.hits)-Math.floor(i*left/move.hits)})
 return hits
}


const glyph31={
 spear:'M50 0L68 34 54 28V100H46V28L32 34Z',
 wheel:'M4 46H96V54H4ZM46 4H54V96H46ZM14 20L20 14 86 80 80 86ZM14 80L80 14 86 20 20 86Z',
 seal:'M10 8H90V92H10ZM20 18V82H80V18ZM50 22L74 50 50 78 26 50Z',
 rose:'M50 50Q-12 10 46 3L50 50Q90 -12 97 46L50 50Q112 90 54 97L50 50Q10 112 3 54Z',
 fire:'M50 99Q-5 84 28 27L36 52Q59 25 47 1Q86 27 74 61L87 39Q103 97 50 99',
 crown:'M5 21L33 48 50 5 67 48 95 21 80 75H20ZM20 83H80V93H20Z',
 stone:'M2 41L23 8 68 3 96 34 81 85 39 98 6 73ZM20 39L52 16 33 44 42 77Z',
 arrow:'M50 0L63 28 53 21V78L63 69V88L50 100 37 88V69L47 78V21L37 28Z',
 iron:'M50 0L60 16 85 8 82 30 100 50 82 64 87 92 61 84 50 100 39 84 13 92 18 64 0 50 18 30 15 8 40 16ZM50 23A27 27 0 1 0 51 23Z',
 flag:'M14 100V2H20V10Q43 0 62 12T98 10L85 32 98 53Q70 65 53 53T20 55V100Z',
 claw:'M10 95L24 23 39 4ZM36 95L50 23 65 4ZM62 95L76 23 91 4Z',
 sand:'M0 36Q32 -8 98 26Q52 20 0 36M10 56Q60 18 90 46ZM23 76Q39 54 78 64L44 96 50 73Z',
 cut:'M0 96Q57 53 99 3Q66 68 0 96'
}
function counterFX31(stage,target,f,move,pace,later,number,shake){
 const board=stage.getBoundingClientRect()
 const pos=el=>{const r=el.getBoundingClientRect();return [r.left-board.left+r.width/2,r.top-board.top+r.height*.45]}
 const [x,y]=pos(target),color=rival(f)[3]
 const layer=document.createElement('div')
 layer.className='salvo31';layer.setAttribute('aria-hidden','true')
 layer.style.setProperty('--ink',color);stage.append(layer)
 const anim=(el,frames,ms)=>el.animate(frames,{duration:ms/pace,fill:'both',easing:'ease-out'})
 const put=(text='')=>{const e=document.createElement('div');layer.append(e);e.textContent=text;return e}
 const banner=put(fightName(f)+'　'+(move.stopped?'기절':(move.special?'✦ ':'평타 · ')+move.name))
 banner.className='chant31'
 const span=move.special?1200:685
 anim(banner,[{opacity:0,translate:'15% 0'},{opacity:1,translate:'0 0',offset:.18},{opacity:1,offset:.75},{opacity:0}],span)
 later(span+110,()=>layer.remove())
 if(move.stopped)return
 if(move.special){
  layer.classList.add('eclipse31')
  if(!preBoss43(f)&&(!dungeon26(f)||![1,2,5].includes(f.depth))){
   const mark=rivalCast40(stage,stage.querySelector('[data-enemy="0"]'),f,pace)
   later(1000,()=>mark?.remove())
  }
  if(s.fx)noteHz(98,.42,.045)
 }
 let chain=0
 for(const {k,loss} of move.blows){
  const src=stage.querySelector('[data-enemy="'+k+'"]')
  if(!src)continue
  const art=k?(['','spear','iron','arrow','cut','arrow','cut'][k]||'cut'):move.projectile
  const big=!k&&move.special,idx=k?0:chain++,delay=k?(k-1)*52:big?235+idx*148:195
  const fly=big?395:195
  later(delay,()=>{
   const [a,b]=pos(src),e=put(),size=Math.min(board.width*.28,board.height*.5,big?136:k?42:72)
   e.className='bolt31';e.style.cssText=`left:${x}px;top:${y}px;width:${size}px;height:${size}px`
   e.innerHTML=`<svg viewBox="0 0 100 100"><path fill-rule="evenodd" d="${glyph31[art]}"/>${art==='wheel'?'<circle cx="50" cy="50" r="43" fill="none" stroke-width="7"/>':''}</svg>`
   const roll=['wheel','iron','rose','stone','sand'].includes(art),drop=['stone','spear','crown','seal','flag','fire'].includes(art)&&big
   const dx=drop?(idx-(move.hits-1)/2)*25:a-x,dy=drop?-y-size*.4:b-y
   const rot=art==='arrow'||art==='spear'?Math.atan2(dy,dx)*180/Math.PI-90:0
   anim(src,[{transform:'none'},{transform:'translate(-18%,-6%)'},{transform:'none'}],fly)
   anim(e,[{transform:`translate(${dx}px,${dy}px) rotate(${rot}deg) scale(.42)`,opacity:.25},
    {transform:`translate(${dx*.56}px,${dy*.56-(roll?35:0)}px) rotate(${roll?180:rot}deg)`,opacity:1,offset:.48},
    {transform:`rotate(${roll?360:rot}deg)`,opacity:1,offset:.85},{transform:`rotate(${rot}deg) scale(1.4)`,opacity:0}],fly*1.17)
  })
  later(delay+fly,()=>{
   if(big){
    const field=put();field.className='sig31 '+art+'31'
    field.style.left=x+'px';field.style.top=y+'px'
    const trace={
     spear:'M50 44L65 61 60 65 97 90 63 77 70 91 49 55 37 73 6 80 29 68 15 59 36 62Z',
     wheel:'M4 60L100 30 26 63 94 55 2 79Z',
     seal:'M1 1H99V99H1ZM5 5V95H95V5ZM50 12L89 50 50 88 11 50ZM50 20L19 50 50 80 81 50Z',
     rose:glyph31.rose,fire:glyph31.fire,crown:glyph31.claw,
     stone:glyph31.stone,arrow:glyph31.cut,iron:glyph31.iron,flag:glyph31.flag
    }[art]||glyph31[art]
    field.innerHTML='<svg viewBox="0 0 100 100"><path fill-rule="evenodd" d="'+trace+'"/></svg>'
    anim(field,[{opacity:.9,transform:'scale(.3)'},{opacity:0,transform:'translateY('+(art==='fire'?'-55%':'0')+') scale(1.55) rotate('+(['rose','iron'].includes(art)?115:0)+'deg)'}],355)
   }
   if(!k){shake(target,!loss);if(s.fx)noteHz(big?73+idx*22:147,.21,.05)}
   if(loss||!k)number(target,loss?'−'+loss:'◆',loss?k?'#ffc889':'#ff8e95':'#8feaff',k?18*k-40:idx*21)
   for(let n=0;n<(big?18:k?4:8);n++){
    const spark=put();spark.className='spark31';spark.style.left=x+'px';spark.style.top=y+'px'
    const angle=n*137,dist=(big?100:46)*(.55+n%4*.15)
    anim(spark,[{transform:`rotate(${angle}deg)`},{transform:`rotate(${angle}deg) translateX(${dist}px) scaleX(.1)`,opacity:0}],big?360:190)
   }
  })
 }
}


function preview31(i,special=true){
 const box=byId('moment'),f={i,turn:0,roll:special?12:4,field:{escorts:[]}},move=intent31(f)
 move.blows=blows31(f,move,0)
 box.className='demo31'
 box.innerHTML=`<small>적 도감　·　연출 미리보기</small><h2 id="momentTitle">${fightName(f)}　${move.name}</h2>
 <div class="scene31"><div>${figure(5,false,false)}</div><div data-enemy="0">${warrior(i)}</div></div>
 <p class="rivalBio40"><b>${villains40[i][1]}</b> · ${villains40[i][2]}</p><p>${move.tip}　·　${move.hits}회 타격</p>
 <button onclick="preview31(${i},false)">평타</button><button class="gold" onclick="preview31(${i})">전용기</button>
 ${i===0?'<button onclick="watchTrio47(-1,1)">골리앗 전용 연출 4종</button>':''} <button onclick="this.closest('dialog').close()">닫기</button>`
 if(!box.open)box.showModal()
 const stage=box.querySelector('.scene31'),target=stage.firstElementChild
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const later=(ms,fn)=>setTimeout(()=>{if(stage.isConnected&&box.open)fn()},ms)
 counterFX31(stage,target,f,move,.8,later,()=>{},el=>el.animate([{filter:'brightness(3)'},{filter:'none'}],230))
}
