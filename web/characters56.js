// Side-facing companion art. Each character has a separate cloak, torso, gaze,
// leading arm, weapon and boots so battle poses can articulate at their joints.
// Coordinates are authored on a 122 x 140 grid inside the legacy 61 x 70 frame.
const companionArt56=(() => {
 const ink='#211729',gold='#ffce60',bronze='#a75525',shine='#fff4c2',steel='#536179'
 const path=(d,c,w=0,edge=ink)=>'<path d="'+d+'" fill="'+c+'"'+(w?' stroke="'+edge+'" stroke-width="'+w+'"':'')+'/>'
 const line=(d,c,w=1.6)=>path(d,'none',w,c)
 const gem=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const joint=(name,data)=>'<g class="'+name+'">'+data+'</g>'
 const move=(t,data)=>'<g transform="'+t+'">'+data+'</g>'
 // Main cloth, shadow, light, mantle, hair highlight and complexion.
 const palette=[
 ['#703e8a','#321d49','#d39ee3','#572373','#885849',1],
 ['#488250','#164333','#aad676','#28624c','#ae6c39',2],
 ['#3061ae','#1c315f','#65ccfa','#1d4b96','#aa6754',0],
 ['#276380','#17304b','#57d5c7','#224a67','#f9f4eb',2],
 ['#803324','#551c31','#fe9d42','#c53128','#ad6541',1],
 ['#2e5963','#142e42','#6fa5a3','#d84022','#fc9753',1],
 ['#62408e','#3b1e59','#bbbbff','#963562','#956247',1],
 ['#90222d','#351d32','#fe7d50','#bd2538','#97614c',2],
 ['#a05477','#572646','#ffb2db','#7a4074','#ed9564',0],
 ['#296151','#153447','#73cb7d','#205a3d','#956447',1],
 ['#4c742f','#27352a','#bee367','#315527','#a5693c',3],
 ['#335378','#182b52','#77b2d0','#253854','#ffffff',2],
 ['#a86331','#56292d','#ffcf76','#8f492f','#fffbdf',1],
 ['#e9dec0','#8e5b40','#fffbe1','#b2382c','#ffffff',1],
 ['#2b4297','#241849','#6fb8f0','#263d94','#815665',1],
 ['#9c4e37','#462038','#f5af72','#943333','#b4a08e',2],
 ['#097f85','#103458','#5dd9ce','#0b5c6d','#79547d',0],
 ['#767088','#3b2846','#d2d0e4','#534453','#fffbed',1],
 ['#9f4322','#48202b','#ffc555','#78321d','#a56b45',3],
 ['#a85226','#541e22','#efa349','#84734d','#dd9551',2],
 ['#c12446','#6f102c','#ffa474','#ad2431','#973630',1],
 ['#744437','#3a2630','#e3954d','#7d2520','#fff6dc',2],
 ['#7442b8','#34244c','#bf82ec','#462478','#a76c58',2],
 ['#a7531f','#582228','#ffc965','#e05e24','#c76e2c',2],
 ['#205476','#101a39','#59a8d8','#1a426d','#aa8b99',1],
 ['#b84b6c','#57264a','#ffbda4','#a84469','#ae6357',1],
 ['#995027','#4d2134','#ffa957','#562c3a','#7a5751',3],
 ['#249e92','#123e48','#9defd2','#14727a','#7b5253',1],
 ['#5e358a','#2c2045','#eeacfc','#412270','#fff0d3',2],
 ['#184c97','#17204c','#6edfff','#124675','#b87834',1],
 ['#e9d6b2','#8c5948','#fff7d4','#9b722d','#b1734f',2],
 ['#993447','#4a2247','#e59bab','#6b2d58','#7d4b4c',2]
 ]
 const skins=[
 ['#ffc494','#ce7862','#ffe2bd'],['#eda068','#a64a39','#ffd398'],
 ['#d9804d','#8d3c34','#ffb676'],['#b15e37','#6d2c2c','#eb9760']
 ]
 const memo=[]
 function draw(i,awake,star,ascended,forged,bust){
  const [base,shade,lit,cloak,streak,tone]=palette[i],[skin,tan,light]=skins[tone]
  const [,,,style,,hair]=signatures[i],[,,spell,rim,mark]=signatures40[i]
  const front=awake?rim:lit
  const armor=[4,7,21,29].includes(i),strong=armor||i===26||i===18
  const royal=[0,14,16,22,28].includes(i),veil=style==='veil',woman=veil||[16,22].includes(i)
  const beard=[0,3,4,7,9,11,12,13,15,17,18,19,21,23,24,26,28,31].includes(i)
  const elder=[11,12,13,17,18,28].includes(i),traveler=woman||elder||royal||[6,15,30,31].includes(i)
  const band=style==='sail'||style==='band',wrap=style==='turban'||style==='court'
  const outline=(d,c,w=2.25)=>path(d,c,w)
  const jewel=(x,y,r=4,c=spell)=>gem(x,y,r+1,ink)+gem(x,y,r,gold)+gem(x,y,r*.7,c)+gem(x-r*.18,y-r*.3,r*.3,'#fff')
  const emblem=(x,y,s,c)=>move('translate('+x+' '+y+') scale('+s+')',line(mark,c,4))
  const hairBase=path('M43 39Q34 28 43 15Q48 6 66 8Q82 8 84 24L75 40L56 48Z',hair,2.3)
  const ears=outline('M51 32C40 23 39 40 53 40Z',skin,1.7)+line('M45 33L48 34V36',tan)
  const eyes=joint('gaze56',
    path('M56 30L68 31Q63 38 58 34ZM74 30L81 28Q81 34 76 34Z','#fff')+
    path('M54 28L67 30L68 32L58 31ZM74 30L82 27L81 30L74 32Z',ink)+
    gem(63.5,32.5,3.2,ink)+gem(64,33,1.7,streak)+gem(64.8,31.5,1,'#fff')+
    gem(78,31.4,2.4,ink)+gem(78.5,30.9,.9,'#fff'))
  const gaze=woman?'M55 26Q60 24 67 28Q60 26 55 26M74 27L81 24L78 24Z':
    'M54 24L69 28L68 30L57 27ZM73 28L82 23L80 27L74 30Z'
  const finish=data=>joint('ink81',data)
  const shade81=d=>'<path d="'+d+'" fill="#231439" opacity=".31"/>'
  const rim81=d=>'<path d="'+d+'" fill="#fff3c7" opacity=".72"/>'
  const cheek=outline('M48 25Q52 10 70 14Q83 15 81 31L82 37L77 44L70 48Q57 46 51 40Z',skin)+
    path('M53 27L72 17L81 24L80 32L81 36L71 45L61 40Z',light)+
    path('M51 20L77 15L82 23L71 21L60 27L60 22L53 34Z',tan)+
    path('M73 33L76 37L72 38L74 36Z',tan)+
    path('M59 37L64 37L61 39ZM78 34L80 34L79 36Z',skin)+
    finish(shade81('M52 24L73 19 80 24 70 22 60 28 59 26 54 34Z M53 35L61 42 72 46 63 45Z')+
     rim81('M57 36L64 36 60 37.5Z M73 33L75 36 73 36Z'))+
    ears+eyes+path(gaze,ink)+line('M67 41L74 40',beard?ink:'#9e3e36',1.5)
  const whiskers=beard?(elder?
    outline('M48 34L57 39L65 37L72 39L78 37L81 35L81 46L78 44Q79 55 68 64L69 57L62 62Q51 54 51 44L48 47Z',hair,1.8)+
    path('M52 40L59 45L60 51L56 46L61 57L53 50ZM78 44L70 48L68 57L76 49L72 55Z',streak)+
    path('M63 42L71 39L77 41L72 42L68 42L62 46Z',ink)+line('M58 42L68 39M74 39L78 41',streak):
    outline('M50 35L58 40L65 38L71 39L78 37L81 35L80 43L72 51L62 48L54 43Z',hair,1.65)+
    path('M65 41L74 40L72 42L67 43Z',light)+path('M54 39L64 45L70 48L61 46ZM78 40L74 47L79 42Z',streak)):''
  const locks=woman?
    outline('M45 31Q37 13 55 9Q71 4 82 17L85 26L74 16Q73 23 64 26L66 19L55 29L53 40L48 35Z',hair,1.7)+
    path('M49 27Q50 12 69 14L60 16L62 17ZM69 16L66 23L71 18Z',streak)+
    line('M51 34Q52 47 44 53',hair,5)+line('M52 40Q52 46 48 49',streak,1.4)+jewel(47,40,2.8):
   style==='bald'?
    outline('M44 29Q43 11 60 9Q79 9 81 24L76 23L67 26L55 24L49 33Z',skin,1.5)+
    path('M54 15Q68 6 78 19L65 15Z',light):
   elder?
    outline('M43 28Q35 29 36 40L38 38L35 49L47 44L52 35L54 24Q66 24 75 16Q82 21 83 25Q84 6 65 6L58 8L60 4Q33 11 40 30Z',hair,1.9)+
    path('M42 25Q40 10 71 10L59 13L63 14L49 20L55 14ZM40 43L44 32L46 38Z',streak):
   style==='curl'?
    outline('M47 35L40 40L40 35Q29 34 36 26Q30 19 41 15L39 10L47 13Q46 4 58 8Q65 0 73 9Q85 3 83 14L88 15Q86 24 78 23L79 19L69 26L68 19Q60 27 56 20L51 28L52 35Z',hair)+
    path('M39 24L44 16L48 16L55 10L65 12L71 9L79 11L75 15L64 14L55 18L54 15ZM44 26L47 22L45 32Z',streak)+line('M59 10L63 10M73 11L78 12',gold,1.3):
    outline('M51 36L47 29L39 35L40 24L33 25L41 16L36 17Q42 11 54 10L49 6L65 8L70 4L73 9Q83 8 86 21L76 17L79 22L69 18Q62 26 56 27L59 19Q51 23 51 36Z',hair,1.9)+
    path('M41 21L52 13L66 11L60 14L65 14L54 17L56 14ZM69 13L76 12L81 17Z',streak)
  const helm=outline('M39 27Q39 8 59 7Q80 3 85 24L79 22L66 26L51 23L50 37L43 43L39 36Z',steel)+
    path('M42 23Q48 4 70 11L57 14L50 21L45 19ZM66 20L74 12L81 19Z','#c0d7e0')+
    outline('M37 23L61 20L62 7L69 6L69 21L85 18L84 23L72 26L70 31L65 26L50 26L46 38L42 36L44 26Z',gold,1.6)+
    line('M41 23L64 21L66 9M72 22L81 20',shine)+jewel(67,22,3.7,cloak)
  const crown=outline('M41 21L36 6L49 12L52 4L60 11L70 1L74 11L84 5L81 19L69 23Z',gold,2)+
    path('M42 12L54 18L63 16L70 7L73 16L80 11L78 18L67 21L44 18Z',bronze)+
    line('M43 19L66 21L79 18',shine)+jewel(69,15,4,cloak)+jewel(52,15,2.8,spell)
  const hood=outline('M37 54L31 48Q37 37 35 23Q37 4 58 4Q75 0 84 15L86 31L82 26Q76 11 64 12L48 21Q44 37 49 49Z',i===2?shine:base)+
    path('M38 38L39 18L56 7L68 8L47 15Z',i===2?'#96bef0':lit)+
    line('M38 49L44 34L46 19L63 10L75 12L84 22',i===2?bronze:gold,2)+jewel(44,35,3.5)
  const turban=outline('M39 25L37 16L42 8L71 3L82 8L84 18L77 21L62 19L46 29Z',style==='turban'?shine:base)+
    path('M40 20L47 12L68 6L50 16L74 10L79 13L48 24Z',style==='turban'?'#d7985b':lit)+
    line('M40 14L69 18L82 13M43 24L72 6',gold,2.5)+jewel(66,16,4.5,cloak)
  const top=armor?helm:style==='king'||style==='queen'?crown:veil?hood:wrap?turban:
    style==='leaf'?outline('M43 25L33 16L47 18L41 9L58 17L61 8L68 17L81 10L78 17L87 16L77 22L62 19Z',lit,1.7)+line('M43 22Q61 16 77 21',gold):
    band||style==='locks'?outline('M37 21Q53 14 83 17L84 22L70 21L42 27Z',cloak,1.6)+line('M40 22L62 18L81 18',lit,2)+jewel(43,23,3.3):''
  const plume=armor?outline(i===7?'M58 14Q49 -8 22 9L8 28L27 20Q38 4 58 14Z':
    'M61 13Q42 6 28 19L34 9L19 13Q34 -9 66 9Z',cloak)+path('M28 10Q41 2 56 8L45 7L35 11L40 7Z',lit):
    band?outline('M43 22Q20 12 8 33L22 28L17 41L43 27Z',base,1.75)+line('M18 27L38 23',lit,2):''
  const mane=style==='locks'||style==='wild'||woman||elder?
    outline('M52 15Q32 16 32 37Q25 57 12 61L27 63L16 73Q41 74 55 45L50 62L67 50Z',veil?cloak:hair)+
    path('M37 26Q34 52 21 59L34 55L28 63L42 48Z',veil?lit:streak)+
    (style==='locks'?line('M43 19Q43 53 18 59M48 19Q48 54 27 68M53 25Q50 63 41 67',hair,5)+line('M34 50L41 55M23 54L28 60M42 60L49 61',gold,3):''):''
  const head=joint('head56',plume+hairBase+cheek+whiskers+locks+
   finish(style==='curl'?shade81('M35 24Q38 31 44 26L42 32 48 29 46 35 39 34Z M51 18Q60 16 62 12L59 17 68 15 59 20 54 18Z')+
    rim81('M41 17L47 15 43 19ZM52 12L57 9 63 12 57 11ZM70 10L77 10 73 12Z'):
    woman?shade81('M42 24Q44 15 53 13L46 22 46 30ZM58 21L65 13 64 18Z')+
    rim81('M48 19Q52 11 64 12L56 14ZM67 11L77 15 73 15Z'):
    style==='bald'?'':rim81('M48 14L54 11 61 11 52 13ZM68 10L75 11 78 14Z'))+top+
   (armor?finish(rim81('M46 19Q50 10 61 10L54 13 51 19Z M71 10L77 13 79 17 74 15Z')+
    shade81('M52 19L60 13 60 18Z M71 17L76 15 82 18Z')+gem(48,24,1.1,shine)+gem(78,21,1,shine)):''))
  if(bust)return joint('bust56',mane+outline('M16 83L28 54L56 46L72 46L88 53L93 84Z',base)+line('M31 53L66 66L80 53',gold,4)+head)
  // The tucked and planted legs are independent of the belt and torso.
  const cape=joint('cape19',
    outline(strong||i===5||band?'M58 48Q39 42 27 53L4 73L22 67L6 87L20 83Q14 92 7 95Q44 97 54 66Z':
     'M56 45Q23 49 22 72Q20 90 2 108L16 104L10 114Q46 113 60 86L80 98L69 54Z',cloak)+
    path(strong||i===5||band?'M49 53L16 69L31 62L15 81L32 72L20 91L44 76Z':
     'M44 52Q31 70 13 101L34 81L22 107L53 76Z',shade)+
    line(strong||i===5||band?'M14 69L36 52L46 51M13 93L31 83':'M18 97L36 60L47 52M18 109L38 102',awake?shine:gold,2))
  const legLeft=joint('trailLeg56',
    outline('M48 80L65 87L45 111L40 127L41 136H19L22 130L28 128L33 102Z',shade)+
    path('M50 91L36 104L43 109L53 102Z',lit)+
    outline('M32 104L46 108L39 125L42 129L43 136L20 136L22 128L27 126Z','#493044',1.8)+
    path('M35 109L41 112L34 124L29 127Z','#a46040')+
    finish(shade81('M32 108L42 112 31 114ZM29 124L38 126 25 130Z')+line('M30 116L39 119M32 112L40 115','#d29460',1.3))+
    line('M33 107L44 110M29 121L39 124M23 133L39 133',gold,2))
  const legRight=joint('plantLeg56',
    outline('M61 90L76 84L88 103L88 122L91 129L103 134L102 136H79L80 129L74 110Z',steel)+
    path('M69 94L74 90L86 105L80 108Z',lit)+
    outline('M73 109L88 105L90 126L104 133L103 136L78 136L80 129Z','#493044',2)+
    path('M79 115L85 111L87 126L96 132L83 129Z','#aa694a')+
    finish(shade81('M77 112L87 110 78 117ZM81 127L88 126 85 131Z')+line('M80 117L87 115M81 121L87 119','#e0a569',1.3))+
    line('M77 111L87 108M81 126L89 124M82 133H100',gold,2))
  const skirt=traveler?
    outline('M48 76L72 76Q89 96 92 116L75 112L74 122L48 125L49 120L27 121L35 109L24 110Z',base)+
    path('M52 81L34 117L47 116L58 91L54 120L68 119L64 79ZM72 84L85 111L77 107Z',shade)+
    path('M55 79L63 78L68 119L57 121L60 94L43 114Z',lit)+
    line('M32 117L50 115L54 110L52 121L71 118L72 105L86 111',gold,2.5):
    outline('M43 75L73 75L91 97L74 105L66 96L62 104L27 98Z',base)+
    path('M45 80L33 96L47 98L55 86L51 100L60 101L63 81Z',shade)+
    path('M68 81L73 82L86 96L75 102Z',lit)+
    line('M33 96L61 101L65 90L75 102L85 97',gold,2.35)
  const pleats81=finish(traveler?
    shade81('M48 81L72 82 79 93 68 88 74 112 64 86 55 100 57 88 41 111 50 87Z')+
    rim81('M63 89L67 116 64 118Z M42 112L51 95 47 107Z')+
    line('M38 112L47 110M57 116L68 114M76 104L84 107',gold,1):
    shade81('M42 81L72 80 80 90 70 85 77 98 66 87 61 97 59 86 42 95 51 85Z')+
    rim81('M69 85L81 96 77 98Z M53 91L50 97 47 96Z'))
  const trim=traveler&&star>=5?line('M43 109L50 102L48 111M67 109L69 102L73 108',shine,2.25):''
  const armorSkirt=armor?
    outline('M40 78H72L85 99L77 101L68 91L72 106L62 107L58 92L53 104L43 103L45 92L36 101L27 96Z',bronze,1.8)+
    path('M42 81L48 84L35 98L30 95ZM50 82L57 82L51 101L46 100ZM60 83L65 83L69 104L64 104ZM68 82L72 82L82 98L78 98Z',gold):''
  const chest=outline('M45 51L54 44L68 44L77 52L79 62L74 77L50 80L39 63Z',base)+
    path('M47 55L67 60L48 64L67 68L51 71L59 77H44Z',shade)+
    path('M67 54L75 56L74 62L67 68L73 68L69 75L63 77L66 64L55 62Z',lit)+
    outline('M54 40L68 42L70 49L64 56L53 48Z',skin,1.5)+
    (armor?outline('M44 52L65 58L76 52L82 62L75 79L48 79L43 66Z',steel)+
      path('M48 55L64 60L77 56L80 62L60 65L48 62Z','#bdc2b9')+
      finish(rim81('M52 57L64 60 73 58 58 63 52 61Z M65 70L77 67 71 71Z')+shade81('M48 62L61 65 79 62 65 69 50 66Z'))+
      line('M48 65L62 69L78 65M50 71L62 74L76 71',gold,2.6):
     royal?outline('M44 51L66 58L76 53L71 76L60 80Z',shade,1.6)+
      line('M45 52L63 74L77 52M49 56L65 61L75 56',gold,2)+emblem(55,57,.37,lit):
     i===26?outline('M46 55L66 58L75 53L78 62L71 78L49 78Z',skin,1.6)+
      path('M46 60L53 64L65 63L65 58L68 63L77 61L66 67L63 76L51 75Z',tan)+
      line('M54 68L61 69M68 69L73 68M58 73L61 73',skin,2):
      line('M46 55L65 62L75 54M56 72L75 58',gold,2))
  const detail= i===6?['#ed3346','#ffba3a','#13d9b2','#5e8eff','#ff567f'].map((v,n)=>line('M'+(49+n*6)+' 58L'+(49+n*5)+' 79L'+(33+n*11)+' 115',v,4)).join(''):
    i===28?outline('M51 57L74 56L72 75L53 73Z',gold,1.3)+
      Array.from({length:12},(_,n)=>gem(56+5*(n%3),59+Math.floor(n/3)*4,1.95,['#bd1e51','#0d8f82','#4e4889','#f18519'][n%4])).join(''):
    i===5||i===9||i===19||i===23||i===26?line('M74 50L44 77','#5e2f2a',7)+line('M74 50L44 77','#d39154',3)+jewel(59,64,3):
    i===18?outline('M32 57L35 47L43 50L47 43L54 48L59 44L68 53L75 49L80 60L71 57L59 66L49 57L42 61Z','#b27542'):
    emblem(46,83,traveler?.51:.32,shine)
  const sash=outline('M42 72L74 74L76 80L44 83Z','#73332c',1.8)+
    line('M45 73L74 76M47 81L73 79',gold,1.7)+jewel(61,78,5)+
    outline('M39 77L49 79L47 92L35 93L33 85Z','#a55730',1.7)+line('M35 83L41 87L48 85',gold,1.6)+finish(shade81('M36 86L42 89 47 87 46 91 36 92Z')+gem(41,86,1.45,shine))
  const scarf=outline('M36 48L48 43L61 50L77 46L76 53L55 61Z',cloak,1.9)+
    path('M44 47L58 56L74 50L62 52L55 50Z',front)+
    finish(shade81('M42 49L53 50 62 52 72 49 56 57Z')+rim81('M48 46L57 49 53 49Z M65 50L75 47 71 50Z'))+
    line('M43 50L56 58L70 54',gold,1.6)
  const backHand=outline('M22 78L32 81L31 87L25 91L19 89L18 84Z',skin,1.7)+
    line('M20 84L24 86L28 84M26 86L25 89',tan,1.5)
  const backArm=joint('backArm56',
    outline('M45 51L50 61L38 76L30 85L20 80L29 64L34 52Z',strong?skin:base)+
    path('M37 56L43 59L33 72L28 77Z',strong?light:lit)+
    outline('M28 66L39 72L31 84L21 78Z',armor?bronze:shade,1.7)+
    line('M28 69L37 73M24 75L32 80',gold,2)+backHand+
    (armor||royal||star>=3?
      outline('M28 61L33 49L45 45L54 51L49 62L39 58Z',armor?steel:shade,1.9)+
      path('M31 58L36 50L45 48L51 51L41 52L36 56Z',armor?'#eae0c4':lit)+
      finish(shade81('M33 57L47 50 53 52 48 59 44 55Z')+rim81('M34 53L44 47 49 50 42 50Z'))+
      line('M31 59L40 56L48 60L52 52',gold,2.4)+jewel(43,54,3):
      outline('M30 60L37 49L48 49L48 60L40 66Z',base,1.6)+line('M33 60L40 63L46 59',gold,2)))
  // The pivot of every held item is the palm at (95,68). Cast rotations
  // belong to the outer joint. The item itself retains its authored angle.
  const staff=[6,7,10,11,12,13,16,18,21,22,24,28].includes(i)
  const propAngle=[16,24,-5,9,17,18,7,12,15,-4,12,19,13,13,-6,14,23,16,20,-5,6,14,20,10,10,10,18,-9,16,-5,11,12][i]
  const propGrip=[32,26,10,28,24,26,25,30,26,21,25,28,26,28,21,24,26,29,27,14,24,27,19,25,27,11,28,24,27,18,22,25][i]
  const propScale=[0,7,9,12,13,14,16,18,21,24,26,28,29].includes(i)?2:1.72
  const motif=({
   0:path('M9 2L12 8L10 24L9 25Z','#75b9e8')+line('M9 3V24',shine,.8),
   4:path('M2 9L13 7L9 11L6 23L6 13Z',bronze)+line('M5 17L11 16',gold,1),
   6:line('M9 15V3M8 9L4 5M10 11L14 6M9 16L5 11M9 14L13 12',bronze,1),
   11:path('M2 10L14 6L8 12L2 13Z',steel),
   14:line('M4 16L9 18L14 16L12 23L9 26L6 23Z',gold,1)+gem(9,21,2,spell),
   21:path('M4 6Q8 9 14 7L12 9L4 13Z',steel),
   26:line('M5 7L6 16L9 22M9 12L8 15',bronze,1),
   29:line('M4 1Q27 18 4 37',bronze,1.5),
   31:line('M4 2Q-2 14 8 11Q15 7 11 2M8 9L9 16M10 14Q1 19 10 24Q20 18 10 14M10 22L9 30M6 29Q-1 39 12 39L15 31',bronze,1.35)
  })[i]||''
  const prop=move('rotate('+propAngle+' 95 68) translate(95 68) scale('+propScale+') translate(-9 -'+propGrip+')',
    (staff?line('M9 16V51',ink,3.2)+line('M9 16V50',bronze,1.75)+line('M9 44L9 49',gold,2):'')+
    sigArt(i)+motif+(forged?path('M11 1L12 5L16 6L12 7L11 11L10 7L6 6L10 5Z',shine):''))
  const finger=outline('M87 66L93 61L100 62L102 67L98 73L91 73L86 71Z',skin,1.7)+
    line('M91 66L99 65M94 69L99 68',tan,1.6)+line('M90 64L93 63L97 63',light,1.7)
  const arm=joint('leadArm56',
    outline('M68 51L76 51L85 68L92 63L96 73L81 82L74 78L68 65Z',strong?skin:base)+
    path('M72 54L76 54L82 68L75 65Z',strong?light:lit)+
    outline('M76 71L87 65L93 73L81 80Z',armor?bronze:shade,1.7)+line('M79 71L83 77M86 67L90 74',gold,2.2)+
    '<g class="held grade27-'+star+(ascended?' ascended27':'')+(awake?' awakened24':'')+'" style="--glint:'+spell+'">'+prop+'</g>'+([14,15,30].includes(i)?'':finger))
  const narrow=traveler&&!strong
  const feet=move('translate('+(narrow?8:i===5?-3:0)+' 0)',legLeft)+move('translate('+(narrow?-6:0)+' 0)',legRight)
  const weaponArm=move('rotate('+(i===0?-6:woman?-19:elder?-10:i===5?12:i===14?8:i===26?-12:0)+' 71 54)',arm)
  const torso=strong?move('translate(-9 0) scale(1.14 1)',chest+detail+sash+backArm+scarf):chest+detail+sash+backArm+scarf
  const body=joint('body56','<circle class="edenAimPoint127" cx="60" cy="64" r="1" fill="none" stroke="none" pointer-events="none"/>'+weaponArm+torso+head)
  return cape+mane+feet+skirt+pleats81+trim+armorSkirt+body
 }
 return function render(i,mini,awake,star){
  const forged=signatureRank(i)>0,ascended=!!exalt27(i)
  const key=[i,mini,awake,star,ascended,forged].join('/')
  const slot=2*i+Number(mini)
  if((i!==13||mini)&&memo[slot]?.key===key)return memo[slot].html
  const c=allies[i][7],sig=signatures[i][0]
  const mantle=awake&&!mini?mantle19(i,c)+aura40(i):''
  const halo=star===6&&!mini?halo27(i):''
  const glow=awake&&!mini?'<g class="regal40" aria-hidden="true">'+line('M5 48L11 32M51 17L57 27M5 57L13 60M53 57L57 50','#fff29c',1)+path('M11 9L12 13L16 14L12 15L11 19L10 15L6 14L10 13Z',shine)+'</g>':''
  const art=i===13&&!mini?prophet71(awake):draw(i,awake,star,ascended,forged,mini)
  const html='<svg class="'+(mini?'friend':'traveler')+' champion56" viewBox="'+(mini?'14 1 33 34':'0 0 61 70')+'" role="img" aria-label="'+allies[i][0]+' · '+sig+'" stroke-linejoin="round" stroke-linecap="round" style="--breath79:'+(2.25+(i*13%31)*.037)+'s;--ready79:'+(3+(i*7%23)*.055)+'s;--phase56:-'+((i*17)%37)/10+'s">'+halo+mantle+move('scale(.5)',art)+glow+'</svg>'
  memo[slot]={key,html}
  return html
 }
})()

// Keep the attack pivot inside the existing sprite. Parent travel and skill
// particle timing remain under the battle controller's single impact clock.
// Joint tracks use the same unscaled impact time as damage and the camera.
// Additive transforms preserve the current breath pose on entry and exit.
function poseHero56(actor,i,impact,pace,{skill,burst,assist}){
 const sprite=actor.querySelector?.('svg.champion56')
 if(!sprite||!impact)return
 const bow=i===9||i===29,heavy=[0,4,7,10,11,21,24,26].includes(i)
 const support=skill&&assist,guard=skill&&trait26(i)==='수호'
 const lead=skill?Math.min(impact,burst?940:710):impact
 const recovery=skill?(burst?455:380):265
 const duration=lead+recovery
 const timing={duration:duration/pace,delay:(impact-lead)/pace,composite:'add'}
 function act(name,load,release,follow,phase=.62){
  const part=sprite.querySelector?.('.'+name)
  if(!part?.animate)return
  const ready=lead*phase/duration,contact=lead/duration
  const frames=[{transform:'none',offset:0,easing:'ease-in-out'},
   {transform:load,offset:ready,easing:'ease-in'},
   {transform:release,offset:contact},
   {transform:release,offset:(lead+(burst?62:32))/duration,easing:'ease-out'},
   {transform:follow,offset:(lead+recovery*.52)/duration,easing:'ease-in-out'},
   {transform:'none',offset:1}]
  if(skill)frames.splice(2,0,{transform:load,offset:lead*.81/duration,easing:'cubic-bezier(.38,0,.2,1)'})
  part.animate(frames,timing)
 }
 const lift=support||guard
 if(!skill&&sprite.querySelector?.(".prophet142")){
  act("shoulder142","rotate(-9deg)","rotate(-4deg)","rotate(-2deg)")
  act("elbow142","rotate(-24deg)","rotate(10deg)","rotate(3deg)")
  act("grip142","rotate(36deg)","rotate(-5deg)","rotate(-1deg)")
 }
 act('body56',lift?'translateY(4px) rotate(3deg)':'translate(-3px,3px) rotate(-7deg)',
  lift?'translateY(-4px) rotate(-4deg)':bow?'translateX(2px) rotate(2deg)':'translateX(4px) rotate(8deg)',
  lift?'translateY(1px)':'translate(2px,2px) rotate(4deg)',.46)
 act('head56','rotate(5deg)',lift?'rotate(-9deg)':'rotate(-5deg)','rotate(2deg)',.52)
 act('leadArm56',lift?'rotate(12deg)':bow?'rotate(-10deg)':heavy?'rotate(-54deg)':'rotate(-34deg)',
  lift?'rotate(-62deg)':bow?'rotate(-22deg)':heavy?'rotate(16deg)':'rotate(-12deg)',
  lift?'rotate(-34deg)':bow?'rotate(-16deg)':heavy?'rotate(23deg)':'rotate(5deg)',.68)
 act('backArm56',bow?'rotate(-39deg)':'rotate(-18deg)',lift?'rotate(54deg)':bow?'rotate(36deg)':'rotate(27deg)','rotate(10deg)')
 act('trailLeg56','rotate(-4deg)',lift?'rotate(2deg)':'rotate(8deg)','rotate(4deg)',.39)
 act('plantLeg56','rotate(-6deg)','rotate(1deg)','rotate(-2deg)',.43)
}

// Keep health bars, target markers and battlefield coordinates stationary.
const reactions79=new WeakMap()
function recoil79(unit,pace,strong,blocked=false){
 const ally=unit.hasAttribute?.('data-unit')
 const side=ally?-1:1,weight=blocked?.28:strong?1.35:1
 const duration=(strong?355:275)/pace
 const bend=(selector,deg,dx,lag)=>{
  const joint=unit.querySelector?.(selector)
  if(!joint?.animate)return
  const pose=k=>'translate('+dx*side*weight*k+'px,'+Math.abs(k)*weight*2+'px) rotate('+deg*side*weight*k+'deg)'
  reactions79.get(joint)?.cancel()
  const motion=joint.animate([{transform:'none'},{transform:pose(1),offset:.23,easing:'ease-out'},
   {transform:pose(-.18),offset:.68,easing:'ease-in-out'},{transform:'none'}],
   {delay:lag/pace,duration,composite:'add'})
  reactions79.set(joint,motion)
 }
 bend('.body56,.chest56,.lionHead56,.band56',9,4,0)
 bend('.head56,.helm56',6,1,19)
 bend('.leadArm56,.swing56,.giantSpear56',-17,0,27)
 unit.querySelector?.('svg.traveler,svg.commander56,svg.escort56,svg.rivalComic52,svg.lion56,svg.storm56,svg.gate56')?.animate?.(
  [{filter:'brightness('+(blocked?1.25:strong?2.25:1.8)+')'},{filter:'brightness(1)'}],{duration:150/pace})
}
