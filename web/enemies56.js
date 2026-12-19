// Left-facing, jointed battle drawings. Palette and equipment come from the encounter,
// so the same soldier can wear the heraldry of each front without duplicating art.
const enemyPainter56 = (() => {
 const ink='#221627', hair='#38202a', steel='#859fc1', gold='#e7aa53', gleam='#fff1aa', white='#fff9e9'
 const path=(d,fill,edge=ink,width=1.5)=>`<path d="${d}" fill="${fill}" stroke="${edge}" stroke-width="${width}"/>`
 const flat=(d,fill)=>path(d,fill,'none',0)
 const line=(d,color=ink,width=1)=>path(d,'none',color,width)
 const gem=(x,y,r,fill,edge=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${edge}" stroke-width=".9" fill="${fill}"/>`
 const joint=(name,art)=>`<g class="${name}">${art}</g>`
 const tint=(color,to,ratio)=>{
  const channel=(s,n)=>parseInt(s.slice(n,n+2),16)
  return '#'+[1,3,5].map(n=>Math.round(channel(color,n)*(1-ratio)+channel(to,n)*ratio).toString(16).padStart(2,'0')).join('')
 }
 const dim=c=>tint(c,ink,.53)
 const lit=c=>tint(c,white,.43)
 const root=(label,cls,art,attr='')=>`<svg class="${cls}" viewBox="0 0 100 100" role="img" aria-label="${label}" ${attr}>
 <ellipse cx="50" cy="94.7" rx="34" ry="4.3" fill="#120913" opacity=".36"/>
 <g stroke-linejoin="round" stroke-linecap="round">${art}</g></svg>`

 function mantle(c,dark,trim,banner){
  return joint('drape56',
   path('M40 37L65 34Q73 43 76 57Q82 74 98 81L82 82L91 87Q66 91 56 80L39 75Q31 83 15 86Q27 68 32 54Z',dark)+
   flat('M48 44L64 36Q70 48 72 58Q76 69 84 76L68 67L78 79L55 65L56 80L39 73L24 80L37 54Z',dim(c))+
   flat('M60 38L64 37L69 52L67 51L73 62L61 52Z',c)+
   line('M67 84Q80 87 84 86L76 80L91 80Q82 75 77 67M19 83L29 79',trim,1.1)+
   (banner?line('M69 48L81 74L91 80',lit(c),1.5):''))
 }
 function legs(metal,dark){
  return path('M39 57L61 57L70 74L69 80L75 90L72 95H55Q52 94 54 91L60 86L54 77L50 69L42 79L38 88L40 93H20Q16 90 23 87L29 84L32 71Z',dark)+
   path('M30 71L37 68L45 75L40 80L36 90L27 88ZM56 76L62 70L71 74L69 79L74 90L62 90Z',metal)+
   flat('M36 71L41 75L35 87L30 86L33 76ZM62 73L67 76L70 87L65 88L61 77Z',lit(metal))+
   flat('M37 70L44 75L39 80L35 89L34 86ZM66 73L70 75L68 80L72 88L69 88Z',dim(metal))+
   line('M30 74L36 77L41 76M29 82L37 85M59 78L63 80L69 78M61 85L71 83',dark,1.1)+
   line('M20 90H37M55 93H72M32 72L36 74M60 76L63 77',gleam,1)
 }
 function sash(c,dark,trim,long,armor){
  const hem=long?'M38 54L61 54Q64 71 80 88L66 86L68 90Q54 93 44 90L37 89L23 88Q36 72 38 54Z':'M37 53L60 54L72 70L60 74L50 72L37 73L29 69Z'
  const build=long?
   flat('M43 61L40 79L35 86L44 85L48 65L51 89L61 89L54 66L68 83L76 86L60 59Z',dim(c))+
   line('M26 86L39 87L44 64M54 63L66 88L48 89L45 88M65 81L75 85',trim,1.4):
   path('M35 62L64 61L67 70L56 71L52 66L51 74L43 76L36 72L40 64L34 69L31 68Z',dark,ink,1.2)+
   line('M35 65L33 68M42 65L40 71L44 73L48 72L49 65M56 65L59 69L64 68',trim,1.4)
  return path(hem,c)+build+
   path('M32 36L45 32L59 33L71 38L60 57L59 62L36 60L37 53L31 44Z',armor)+
   flat('M36 44L47 45L59 40L58 46L43 54Z',lit(armor))+
   flat('M58 36L65 40L59 52L59 57L53 56L47 54L55 50Z',dim(armor))+
   path('M34 36L48 32L61 34L45 47L36 43Z',dark)+
   line('M35 38L45 44L58 35M35 46L44 50L58 44M37 51L44 54L57 49',trim,1.5)+
   path('M36 55L45 57L61 54V61L46 64L35 62Z',dark)+
   line('M37 56L44 58L59 55M49 62L60 60',trim,1)+
   path('M39 60L44 55L50 60L44 65Z',gold)+gem(44,60,2,c)
 }
 function shield(c,metal,tall){
  return joint('offhand56',
   (tall?path('M44 45L60 36L81 42L84 63L66 81L46 68Z',metal)+
     path('M48 47L61 40L78 45L80 61L66 76L50 65Z',dim(c))+
     flat('M62 42L77 46L79 61L67 74Z',c)+
     line('M46 48L60 38L78 43M48 50L50 67L64 77',white,1.2):
     gem(66,55,15.8,metal)+gem(66,55,13,dim(c))+gem(66,55,10.3,c))+
   joint('ink81',flat('M55 50L63 44 59 50 56 52Z M68 64L76 59 72 64Z',lit(c))+
    [ [55,49],[74,49],[56,62],[74,62] ].map(([x,y])=>gem(x,y,1.2,gold,ink,.6)).join(''))+
   path('M62 43L67 52L77 55L69 59L65 70L60 60L52 57L60 53Z',metal,ink,1)+
   gem(64,56,4.3,dim(metal))+gem(63,55,2.8,lit(metal))+gem(62,54,1.2,white,'none')+
   line('M62 45L63 52M55 56L60 55M67 60L65 66',white,.9))
 }
 function bracer(skin,metal,c){
  return path('M59 37L70 41L75 54L68 67L59 66L56 60L62 54Z',skin)+
   path('M59 57L65 49L76 54L69 64Z',metal)+
   flat('M65 52L71 55L67 61L62 57Z',dim(metal))+
   line('M62 56L66 51L71 53M66 58L71 54',lit(metal),1.4)+
   path('M59 57L67 62L65 68L62 69L56 66L55 61Z',skin)+
   line('M58 62L57 66M60 63L59 67M62 64L61 68',dim(skin),.9)+
   path('M53 37L64 32L73 35L78 45L72 50L57 46Z',metal)+
   flat('M55 38L65 34L71 36L74 41L67 39L56 42Z',lit(metal))+
   flat('M56 43L68 41L77 45L72 49L58 46Z',dim(metal))+
   line('M57 39L64 35L70 36M59 45L72 48L76 45',white,1.1)+gem(67,42,3,c)+gem(66,41,1,gleam,'none')
 }

 // All weapon handles pass through the same palm at (22, 49).
 function arm(hand,skin,metal){
  return joint('swing56',
   path('M42 38L32 36L28 46L23 44L17 51L30 58L39 51Z',skin)+
   path('M25 44L31 44L35 50L30 57L23 53Z',metal)+
   line('M26 46L30 47L32 50M29 54L25 51',lit(metal),1.4)+
   joint('rivalProp40 grip56',hand)+
   path('M18 45L22 44L26 46L26 50L23 54L18 53L16 49Z',skin,ink,1.2)+
   line('M17 48L22 47M17 50L22 49M19 52L23 51',dim(skin),.9))
 }
 function spear(c){
  return path('M12 18L16 17L34 89L31 92Z','#904633')+
   line('M14 20L31 86','#ffcf75',1.3)+
   path('M10 1L21 15L16 24L8 19Z',steel)+
   flat('M10 3L13 19L9 18Z',white)+flat('M15 18L19 15L11 4Z',lit(steel))+
   path('M12 22L19 20L20 25L13 27Z',gold)+
   path('M18 23Q29 19 33 26L27 26L32 29L18 26Z',c)
 }
 const blade=path('M4 9L16 18L25 39L19 43L8 23Z',steel)+
  flat('M6 12L20 39L18 40L9 22Z',white)+line('M10 18L21 39','#33456c',1.3)+
  path('M18 39L22 38L28 58L24 60Z',hair)+
  path('M11 42L19 39L26 35L31 36L28 40L13 46Z',gold)+gem(20,40,2,gleam)+gem(26,58,2.3,gold)
 const bow=path('M12 17Q25 23 18 39L19 50L17 59Q23 66 13 80L13 72Q13 65 10 62L14 49L12 38Q17 26 12 17Z',gold)+
  line('M13 19L56 47L14 78',white,.95)+line('M9 47L60 47',ink,2.5)+line('M8 46L60 46',gleam,1)+
  path('M1 46L13 42L10 46L13 50Z',white)+path('M51 46L55 42L63 41L60 46L64 50L53 49Z','#b9492d')
 function staff(top){
  return path('M18 25L23 25L26 91L24 95L22 91Z',gold)+
   line('M20 29L24 89',gleam,.9)+path('M14 25L26 25L23 32L18 32Z',gold)+top
 }
 function heroWeapon(i,c){
  switch(i){
   case 1:return staff(line('M20 27Q6 14 17 9T27 18',ink,7)+line('M20 27Q6 14 17 9T27 18',gold,4.4)+line('M17 21Q8 10 21 10',gleam,1.4)+gem(26,18,2.8,'#2c83a1'))
   case 2:return path('M9 27L32 23L30 56L8 61Z','#f4d59e')+path('M6 26L34 22L33 27L6 31ZM6 59L31 55V59L6 63Z',gold)+line('M13 35L28 32M13 38L28 35M13 41L23 39','#956050')+gem(24,41,4.5,'#a52b48')+gem(23,40,1.4,gleam)
   case 3:return staff(path('M20 27Q3 27 4 12L13 17L20 5L26 17L34 11Q35 25 20 27Z',gold)+gem(20,18,6,c)+gem(18,17,2,white,'none'))
   case 4:return staff(joint('flame56',path('M21 27Q4 23 9 10Q12 18 15 14L20 1Q29 9 25 17L33 12Q33 25 21 27Z','#ff5c29')+flat('M21 26Q11 22 15 16L20 19L22 9L25 19L28 17Q29 21 21 26Z','#fff89c')))
   case 6:return staff(path('M13 28L12 22L6 19L7 9L14 12L19 5L25 12L33 8L34 18L28 22L27 28Z',steel)+flat('M8 12L15 16L19 7L19 24L13 20L8 18Z',white)+gem(20,18,4,gold))
   case 7:return bow
   case 9:return path('M16 4L19 4L26 90L23 93Z',gold)+gem(17,6,3,gleam)+
    joint('banner56',path('M18 10C36 1 60 24 88 6L80 23L94 32Q76 41 56 34L20 39Z',dim(c))+flat('M20 11C30 6 51 19 74 13L78 18L85 12L77 24L84 29L20 36Z',c)+line('M21 13Q31 10 46 17M22 33L41 30',gleam,1.5)+path('M27 18L33 23L29 30L23 24Z',gold))
   default:return blade
  }
 }
 function face(i,skin){
  const queen=i===3, silver=i===5
  const curls=silver?'#e7d5bc':i===9?'#783133':hair
  const beard=i===1?path('M40 33L46 33L47 46L42 44Z','#16314e')+line('M41 36H46M42 40H46',gold):
   queen?gem(57,31,2,gold)+path('M57 33L59 37L57 41L55 37Z',gleam,ink,.8):
   i===9?'':path(i===2?'M34 27L43 32L55 25L54 32L43 44L38 35Z':'M33 26L37 30L41 29L47 30L55 23L54 34L49 40L44 43L38 40L33 34Z',curls,ink,.9)+
    line(i===6?'M35 32L39 36M39 32L43 37L43 41M46 32L46 38M50 29L50 34':'M35 31L39 35M49 31L46 37M39 32H44',silver?'#987668':'#98584e',1.1)
  return path('M32 20Q31 9 45 8Q64 7 63 22L59 33L52 35L55 28Z',curls)+
   path('M33 16Q40 10 56 16L56 22Q61 19 60 25Q59 29 55 29L50 33L42 35L35 31L34 27L31 26L33 23Z',skin,ink,1.3)+
   flat('M33 18L49 16L52 20L49 25L44 28L42 26L41 30L36 29L35 26L33 25Z',lit(skin))+
   flat('M49 17L54 19L54 23L58 22L54 28L48 32L40 33L45 30L43 28L50 25Z',dim(skin))+
   joint('ink81',flat('M34 18L52 16 54 21 46 19 38 22 34 20Z',dim(skin))+flat('M46 26L50 25 47 27Z',lit(skin)))+
   joint('glare56',flat('M34 22L38 23L38 25L34 24ZM42 23L50 21L48 25L43 25Z',white)+
    flat('M34 22H36V24H34ZM43 22L46 21L45 25H43Z',ink)+
    line('M33 20L38 22M41 22L51 19',ink,1.8))+
   line('M40 23L38 26L40 27M39 30H44',queen?'#8f2443':'#77392f',1)+
   path('M50 15L57 16L57 21L53 23L54 27L51 25Z',curls,ink,.7)+
   beard+(queen?flat('M38 30L43 29L44 30L40 31Z','#b4284d'):'')
 }
 function crown(i,dark,c,trim){
  if(i===1)return path('M31 27L29 13L37 3L54 3L65 12L69 36L58 40L54 17L34 17Z',dark)+
   path('M30 14L34 8L54 7L63 14L53 18L34 17Z',gold)+
   line('M36 6L52 5M57 19L64 17M58 23L65 21M59 27L66 25M60 31L66 29M60 35L67 33',gleam,1.7)+
   path('M36 14Q32 9 38 5L43 9L40 15L37 19Z',gleam)+gem(38,11,2,'#227b96')
  if(i===9)return path('M32 21Q27 13 37 7Q53 -1 63 13L60 11Q67 25 79 19L74 24Q83 33 90 25Q86 39 73 35L78 39Q63 42 58 28L55 20L42 12Z','#6b2a33')+
   flat('M31 17Q40 4 53 8L42 9ZM45 11L56 11Q66 24 74 22L68 24L77 32Q63 30 58 18Z','#b65347')+
   line('M36 11L43 8M51 10L56 12M59 16Q63 24 70 26','#ffa681',1.1)
  const silhouette={
   2:'M32 17L29 6L36 8L43 1L54 4L61 2L60 17Z',
   3:'M32 18L25 4L36 11L41 1L46 10L56 2L55 11L67 6L59 18Z',
   4:'M31 17V10H35V6H40V2H52V6H57V10H61V17Z',
   5:'M31 17L28 4L38 10L44 2L51 10L62 5L60 17Z',
   6:'M30 18L31 11L38 8L40 2L53 3L58 9L61 11L60 18Z',
   7:'M32 18L27 8L37 11L43 4L52 10L61 7L58 18Z'
  }
  return path(silhouette[i],i===2||i===6?c:gold)+
   flat('M33 15L39 10L46 5L45 13L58 12L49 17Z',trim)+
   path('M31 14L42 15L60 13L60 18L42 19L31 18Z',i===2?gold:dark,ink,1.1)+
   line('M33 15L41 16L58 14',gleam)+path('M37 16L42 10L47 15L42 20Z',gold,ink,.9)+gem(42,15,2.2,c)+gem(41.5,14,.75,white,'none')
 }
 function helm(k,metal,c,tier){
  const plume=k===3?path('M30 26Q22 12 38 4L55 9L67 26L55 33L50 18L34 20Z',dim(c))+line('M30 19L39 10L50 13M32 24L41 18',lit(c),1.5):
   (k===2||k===8?path('M44 14L37 6L55 1L65 5L53 17Z',c)+line('M45 6L53 4L49 11',lit(c),2):
    joint('plume56',path('M39 12Q44 -2 59 3Q71 4 77 17L68 13L72 18L58 13L47 15Z',c)+flat('M42 10Q53 -2 68 10L59 7L65 11L52 8Z',lit(c))))
  return plume+
   path('M31 22L34 13L43 8L55 10L61 16L61 26L56 35L49 33L48 24L35 24L33 29L29 25Z',metal)+
   flat('M32 20L36 14L43 10L41 20ZM45 10L52 12L54 18L47 19Z',lit(metal))+
   flat('M54 11L59 17L60 26L56 32L51 31L52 22L57 19Z',dim(metal))+
   path('M29 20L41 19L52 21L58 18L59 21L50 25L42 23L40 29L37 24L28 23Z',tier===2?gold:metal,ink,1)+
   line('M31 21H40L50 23L57 20M35 16L39 12',white,1.1)+
   (k===8||k===2?path('M33 30L38 27L44 27L52 25L52 33L43 39L35 36Z',metal)+line('M37 30L39 35M41 30L43 36M46 29L47 34',ink,1.6):'')+
   (tier?path('M36 13L41 9L46 14L41 19Z',gold)+gem(41,14,2,c):'')
 }
 function pullString(skin,metal){
  return path('M58 39L67 44L65 52L53 52L49 49L50 45L56 45Z',skin)+
   path('M59 40L70 41L68 53L58 53Z',metal)+line('M62 43L68 44M61 47L67 48',white)
 }
 function braids(c){
  return path('M54 20Q65 22 62 34T65 53L56 44L57 57L51 50Q55 42 52 35Z',hair)+
   line('M57 26Q61 31 57 37L61 47M56 39L55 47',c,1.3)+gem(55,30,2.1,gold)
 }
 function regalia(i,c,trim){
  switch(i){
   case 1:return path('M36 39Q44 49 60 38L54 49L44 55L35 49Z','#166085')+
     line('M37 42L45 49L56 42M37 47L45 52L52 48',gold,1.6)+gem(45,45,3,gleam)+
     path('M39 63L50 63L56 85L41 88L34 85Z',gold)+line('M42 65L40 83M46 65L48 85M49 67L53 82','#1b738e',1.6)
   case 2:return path('M57 35L67 30L78 37L76 58L83 72L70 70L59 63L62 49Z',c)+
     flat('M61 38L68 32L75 38L74 49L68 38Z',trim)+
     line('M60 39L66 35L72 40M63 48L73 64L78 66M62 58L70 64',gold,1.1)
   case 3:return path('M55 38L62 35L71 42L73 61L81 76L68 71L61 60Z',dim(c))+
     line('M56 41L62 39L68 44L70 59L75 69L67 65L63 56',gold)+
     path('M34 39L43 47L56 40L50 55L43 62L36 55Z','#492039')+
     path('M38 46L44 49L52 45L44 56Z',gold)+gem(44,50,2,c)+
     path('M41 62L51 61L58 84L46 92L37 87Z',c)+line('M43 66L45 87L53 81L50 72',trim)
   case 4:return path('M34 61L43 66L58 61L66 84L47 90L29 85Z','#b93819')+
     flat('M31 83L36 71L39 80L43 67L48 80L53 72L54 81L59 71L63 83L45 88Z',gold)+
     line('M34 84L45 87L60 83M36 49L45 56L56 49',gleam,1.3)
   case 5:return path('M52 35L58 35L77 31L71 38L81 43L71 45L78 51L66 50L63 54L54 48Z','#f7ddc2')+
     line('M57 37L63 43L70 37M61 45L65 48L70 44','#a8694b',1.4)+gem(59,41,3,gold)+
     path('M54 54L69 52L71 65L56 67Z','#a63331')+path('M57 60L62 55L68 59L63 64Z',gold)
   case 6:return path('M53 36L68 29L79 35L84 49L77 47L78 53L58 48Z',steel)+
     line('M54 38L67 32L77 36M58 41L69 36L79 40M59 45L70 41L80 45',white,1.45)+gem(64,45,3,gold)+
     path('M36 65L58 64L68 84L45 90L30 84Z',dim(steel))+
     line('M36 67L46 71L58 67M35 72L46 76L60 72M34 77L45 81L61 76M33 82L45 86L64 81',trim,1.5)
   case 8:return path('M55 31L65 25L70 31L80 28L77 35L87 37L77 45L65 40Z',steel)+
     flat('M60 31L65 28L68 33L77 31L72 37Z',white)
   default:return ''
  }
 }
 function goliath(){
  // The original comic art faces left after reflection. Its right fist is at 75,52.
  return joint('giantSpear56',
   path('M64 16L67 15L76 47L73 48ZM76 56L79 55L89 92L87 96Z','#a2502f')+
   line('M66 19L74 46M78 57L88 92',gold,1.1)+
   path('M60 1L71 13L67 21L60 17Z',steel)+flat('M61 4L65 16L61 15Z',white)+
   path('M63 20L69 18L71 24L65 26Z',gold)+path('M69 21Q81 18 86 23L79 23L83 26L70 24Z','#af3d30'))
 }
 function commander(i){
  const [kind,,,dark,c,trim,skin]=villains40[i]
  const metal=i===6||i===8?steel:gold
  const armor=[1,4,6,8].includes(i)?metal:c
  const dress=[1,2,3,4,5,6].includes(i)
  const robe=i===1?'#2284aa':c
  const banner=i===9
  const style=`style="--vc40:${c};--vl40:${trim}"`
  if(i===0)return root(enemies[i][0],'villain40 bronze40 rivalComic52',
   '<g transform="translate(100 0) scale(-1 1)"><image href="/comic-goliath52.webp" x="5" y="1" width="90" height="94" preserveAspectRatio="xMidYMid meet"/></g>'+goliath(),style+' data-art="action-comic"')
  return root(enemies[i][0],'villain40 '+kind+'40 commander56',
   mantle(robe,dark,trim,banner)+legs(metal,dark)+joint('chest56',
    (i===3?path('M35 24Q27 4 49 7Q62 9 64 27L71 51L53 44Z',hair):'')+
    (i===7?'':arm(heroWeapon(i,c),skin,metal))+sash(robe,dark,trim,dress,armor)+
    (i===7?'':bracer(skin,metal,c))+regalia(i,robe,trim)+
    (i===8?shield(c,steel,true):'')+
    joint('helm56',face(i,skin)+(i===3?braids('#b44b63'):'')+(i===8?helm(i,steel,c,2):crown(i,dark,c,trim)))+
    (i===7?arm(bow,skin,metal)+pullString(skin,metal):'')),style)
 }
 function guard(f,k,captain){
  const tier=f.army?.elite36||0
  const cloth=fronts44(f)?profile44(f)[7]:rival(f)[3]
  const metal=tier===2||captain?gold:tier===1?'#a9c9e2':steel
  const shade='#302339'
  const c=captain?tint(cloth,'#a02430',.58):dim(cloth)
  const skin=['','#c77c4d','#a85b38','#dd9b69','#bf7657'][k]
  const weapon=k===1?spear(cloth):k===3?bow:blade
  return root(captain?fightName(f):rank36(f,k),
   'escort56 rank'+k+' '+(tier?'elite36 ':'')+(captain?'captain56':''),
   mantle(c,shade,cloth,false)+legs(metal,shade)+joint('chest56',
    sash(c,shade,lit(cloth),false,metal)+
    (k===3?'':bracer(skin,metal,c))+
    joint('helm56',face(9,skin)+helm(k,metal,cloth,captain?2:tier))+
    arm(weapon,skin,metal)+(k===3?pullString(skin,metal):shield(c,metal,k===2||captain))+
    (captain?path('M31 16L26 3L36 10L44 2L53 10L63 3L57 17Z',gold)+gem(43,12,3.5,c):'')))
 }

 function lion(label,k=0){
  const main=['#9e492d','#875247','#ad582e','#5d3f57','#8a3d42'][k]
  const fur=['#ffb450','#dd995a','#ffc25b','#bd8999','#e79c69'][k]
  const mane=path('M6 35L22 34Q42 9 62 27L78 23L73 38L82 54L71 50L76 72L65 65L58 82L53 76L41 90L36 78L24 82L24 69L11 66L16 53L3 49L15 42Z',main)+
   flat('M18 47L30 33L29 46L40 29L54 28L51 36L62 30L65 46L56 69L49 65L38 79L22 65L25 58Z',dim(main))+
   flat('M11 38L24 36L35 25L28 38ZM39 31L49 23L61 27L66 33L55 29L54 33ZM66 36L72 33L69 40L77 49L69 46L72 62L63 53L58 68L56 58Z',lit(main))+
   path('M20 46Q16 25 30 36L43 32L54 36Q70 24 58 46L56 55L45 67L32 72L22 68L21 59L15 55Z',fur)+
   flat('M27 39L40 34L50 39L43 38L36 43L30 40L24 47Z',lit(fur))+
   path('M19 44L29 49L24 51ZM36 49L51 43L45 50Z',gleam,ink,1.6)+
   flat('M36 45L45 41L49 41L44 43L37 46ZM56 48L50 58L42 55L48 51Z',dim(fur))+
   path('M20 57L29 52L44 55L46 63L38 73L27 73L21 68Z',ink)+
   path('M20 57L30 54L43 56L39 66L37 61L31 64L25 61L24 67Z',white,ink,.85)+
   path('M24 54L36 53L30 59Z',hair)+path('M25 69L33 68L37 66L35 71L29 72Z','#f58c78')
  return root(label,'lion56',
   joint('tail56',line('M76 53Q93 53 87 33T90 9',ink,5)+line('M76 53Q93 53 87 33T90 9',fur,2.3)+path('M89 13Q81 5 95 2L97 14L93 11Z',main))+
   path('M45 39Q76 22 86 46L85 68L92 88L86 92L71 92L71 86L78 84L68 73L48 75L43 88L40 94L20 94Q17 88 24 86L31 84L36 57Z',fur)+
   flat('M65 59L78 48L75 65L86 85L80 84L66 71L49 74L42 87L34 86Z',dim(fur))+
   path('M57 63L70 62L65 81L69 90L67 95H44Q42 89 47 87L54 86Z',fur)+
   flat('M54 79L58 71L63 71L60 86L55 88Z',lit(fur))+
   line('M26 90L25 94M31 90V94M50 91L49 95M55 91V95M75 89V92M81 89V92',ink,1.2)+
   joint('lionHead56',mane))
 }

 function gate(label,ruins){
  if(ruins)return root(label,'gate56',
   path('M6 92V45H22L26 62L39 70L53 65L65 75L74 63L72 51H94V92Z','#b9653b')+
   path('M1 93L12 77L25 73L34 82L45 75L52 81L60 72L74 73L83 83L96 79L99 94Z','#de985a')+
   line('M9 79L18 84L17 92M24 73L28 86L42 88L43 93M59 77L67 81L75 75M74 91L80 83L89 91',ink,1.3))
  const tower=path('M8 36L3 34V15H12V21H18V15H26V21H32V15H38V35L34 36L38 92H4Z','#d28c58')+
   flat('M6 26H35V30H6ZM10 39H27L26 87H7Z','#f7bb74')+
   flat('M30 36L34 36L37 91L29 91ZM7 31L36 32L34 36H9Z','#81433b')+
   path('M13 45Q17 38 21 45V57H13Z',hair)+line('M9 61H34M8 72H35M7 82H35M23 61V72M16 72V82M25 82V91','#9b5341',1)
  return root(label,'gate56',path('M22 91V29H77V91Z','#c87e50')+
   path('M31 91V56Q49 29 70 56V91Z',hair)+path('M34 91V58Q49 37 66 58V91Z','#79362a')+
   line('M50 50V92M34 67H66M34 82H66',gold,2)+gem(45,72,2,gold)+gem(55,72,2,gold)+
   tower+'<g transform="translate(100 0) scale(-1 1)">'+tower+'</g>'+
   joint('banner56',path('M13 15V2L31 7L13 11ZM75 15V2L93 7L75 11Z','#a12743')))
 }
 function storm(label){
  const bands=[...Array(5)].map((_,i)=>{
   const y=i*15+12,x=4+i*7,w=92-i*14
   return joint('band56',path(`M${x} ${y}q${w/2} -18 ${w} 0l-5 16q${-w/2} -9 ${6-w} 0Z`,i%2?'#dda04f':'#ffd486','#784630')+
    line(`M${x+5} ${y}q${w/2-3} -11 ${w-9} 1`,gleam,2))
  }).join('')
  return root(label,'storm56',path('M10 27L89 19L48 97Z','#935441')+bands+
    flat('M11 50L19 48L16 55ZM86 59L91 56L90 65ZM18 79L25 72L26 80Z',gold))
 }
 return {commander,guard,lion,gate,storm}
})()
