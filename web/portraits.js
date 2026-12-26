// Game interpretations. The scripture column identifies the motif, not a historical portrait.
const signatures=[
 ['솔로몬의 판결검','왕의 지혜로운 판결','왕상 3:24–28','king','#532d62','#342538',0],
 ['룻의 보리 낫','보리밭에서 주운 이삭','룻 2:17','veil','#426447','#583d2b',1],
 ['마리아의 은총 등불','천사의 소식에 대한 응답','눅 1:38','veil','#29497e','#51343d',2],
 ['베드로의 투망','갈릴리 어부의 그물','눅 5:4–6','sail','#20576d','#b3a99d',0],
 ['여호수아의 나팔','여리고를 울린 제사장들의 나팔','수 6:13–20','helm','#8a3638','#472f21',0],
 ['다윗의 물매','시냇가의 돌과 물매','삼상 17:40','curl','#75362c','#a84f27',0],
 ['요셉의 곡식 홀','채색옷과 곡식 창고','창 37:3 · 41:48','stripe','#643879','#312237',1],
 ['고넬료의 백부장 창','로마 백부장의 직책','행 10:1–2','rome','#913044','#492e31',2],
 ['다비다의 은바늘','이웃을 위해 지은 옷','행 9:39','veil','#7e4063','#81533a',1],
 ['나다나엘의 무화과 활','무화과나무 아래의 만남','요 1:48','band','#286450','#40252b',0],
 ['아담의 동산 괭이','에덴동산을 돌보는 일','창 2:15','leaf','#43603a','#503329',2],
 ['노아의 방주 망치','방주를 지으라는 명령','창 6:14–16','elder','#395776','#b9c0cc',2],
 ['아브라함의 별빛 지팡이','별을 가리킨 약속','창 15:5','turban','#754827','#dfd0b5',0],
 ['모세의 지팡이','홍해 위로 내민 지팡이','출 14:16','elder','#255a79','#eff1ef',2],
 ['다니엘의 사자 방패','사자들의 입을 막은 천사','단 6:22','court','#544078','#302344',2],
 ['바울의 서신 두루마리','옥중에서 쓴 편지','몬 1:9–10','bald','#74403b','#685550',0],
 ['에스더의 금홀','왕비의 관과 왕이 내민 금홀','에 2:17 · 5:2','queen','#89306a','#271f36',2],
 ['사무엘의 기름 뿔','다윗에게 기름을 부은 뿔','삼상 16:13','elder','#495977','#d3c3ac',1],
 ['엘리야의 불꽃 지팡이','갈멜산의 불과 털옷','왕상 18:38 · 왕하 1:8','wild','#803928','#473538',0],
 ['안드레의 오병이어 바구니','보리떡 다섯 개와 물고기 두 마리','요 6:8–9','sail','#765529','#6a392c',1],
 ['라합의 붉은 밧줄','창문에 맨 붉은 줄','수 2:21','veil','#87273f','#4a2424',2],
 ['갈렙의 산악 도끼','산지를 구한 노년의 용사','수 14:10–12','helm','#725135','#d1c0a3',0],
 ['드보라의 종려 부채','종려나무 아래에서 내린 판결','삿 4:4–5','queen','#4d3572','#4d3236',0],
 ['기드온의 횃불','항아리 속에 감춘 횃불','삿 7:16–20','band','#9a5627','#563422',0],
 ['요나의 파도 작살','큰 물고기 배 속에서 드린 기도','욘 2:1','sail','#174963','#433047',2],
 ['한나의 기도 향로','마음을 쏟아 드린 기도','삼상 1:15','veil','#6f3b63','#55313b',1],
 ['삼손의 턱뼈 곤봉','긴 머리와 나귀 턱뼈','삿 15:15 · 16:17','locks','#813e28','#302235',0],
 ['미리암의 소고','홍해를 건넌 뒤의 찬양','출 15:20–21','veil','#255b61','#352536',0]
,['아론의 싹 난 지팡이','아론의 지팡이에 핀 꽃','민 17:8','turban','#643951','#bfab96',2],
 ['요나단의 언약 활','다윗에게 건넨 활','삼상 18:4','helm','#204980','#432b23',0],
 ['요한의 기도 두루마리','성전으로 향한 기도 시간','행 3:1','sail','#21645b','#45272a',1],
 ['실라의 풀린 사슬','옥문이 열리고 벗겨진 차꼬','행 16:25–26','court','#59467d','#251e27',2]
]
signatures.forEach(([n],i)=>tokens[i]=n)
function signatureRank(i){if(typeof exclusiveSupported257==="function"&&exclusiveSupported257(s,i))return exclusiveEquipped257(s,i)?exclusiveOwned257(s,i).rank:0;return progression().relicRanks?.[i]||0}
function signatureBuff(i){
 if(typeof exclusiveSkillMode257==="function"&&exclusiveSkillMode257(s,i))return [0,0,0]
 const rank=signatureRank(i)+1+exalt27(i)*2,stat=signatures[i][6]===2&&allies[i][6]===99?(allies[i][5]?1:0):signatures[i][6]
 return [0,1,2].map(k=>stat===k?rank:0)
}
const sigCache=[]
function sigArt(i){
 if(sigCache[i])return sigCache[i]
 const [,,,,base,,kind]=signatures[i],accent=allies[i][7],gold='#ffdb84',white='#fff6d2',brown='#98512b',ink='#221932'
 const p=(d,c=gold,w=.7)=>`<path d="${d}" fill="${c}" stroke="${ink}" stroke-width="${w}" stroke-linejoin="round"/>`
 const line=(d,c=white,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`
 const gem=(x,y,r,c=accent)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${gold}" stroke-width=".9"/>`
 const rod=p('M8 9h2v32H8z',brown)+line('M9 14v6m0 8v9',gold,.7)
 const arms=[
 p('M9 1l4 7-2 19H7L5 8z','#c3e6ff')+line('M9 4v21')+p('M2 23l7 3 7-3v4l-6 2v9H8v-9l-6-2z')+gem(9,27,2),
 rod+p('M3 4Q22 7 11 19L8 17Q16 9 3 4Z',white)+line('M5 26L2 12m1 5 3-4m-2 8-3-3',gold,1.6),
 line('M8 24V12Q8 2 13 10',gold,2)+p('M2 14l6-4 6 4-2 10H4z',base)+p('M5 16l3-2 3 2-1 6H6z',white)+gem(8,18,2),
 rod+line('M8 8L1 26l14 6-7-24M5 16l7 6M3 21l11 6m-9 1 5-11M8 30l4-7','#d0f7ef',1.3)+gem(3,26,1)+gem(14,31,1),
 p('M1 7l14-2-4 9-1 14-5 3 2-17z')+line('M3 8l10-2M7 20l4-1M7 23l4-1',white,1.5),
 line('M8 26L2 8Q8 2 14 8L9 26l-3 8',brown,2)+p('M1 8l3-4h8l3 4-6 5z','#966039')+gem(8,6,2.8,'#b6b4bc'),
 rod+line('M9 16V2M9 8L4 5m5 7 5-6M9 16l-5-5m5 1 5-2',gold,2)+gem(9,17,2),
 rod+p('M9 0l5 10-5 6-5-6z','#cad4e8')+line('M9 2v11')+p('M8 15L0 18l4 3-3 3 7-4Z','#db5444'),
 p('M9 2l2 24-2 6-2-6Z',white)+line('M9 27C19 12 1 10 4 25s10 5 10 13',accent,1.8),
 line('M2 3Q23 20 2 38',brown,3)+line('M2 3v35M1 21h14',white)+p('M10 12Q2 9 6 5q6 1 4 7','#8abe57')+p('M12 18l5 3-5 3z'),
 rod+p('M2 7h14v4L3 15z','#9eb6b8')+line('M4 9h10'),
 rod+p('M1 6h11l5 4-7 1-1 3H2Z','#b1c7db')+line('M3 7h8'),
 rod+p('M9 1l2 5 6 2-5 2-3 6-2-6-6-2 6-2Z')+gem(9,8,2,'#dcf6ff'),
 p('M8 42V16L4 9l1-5 4-3 5 1 2 5-3 4-2-2 2-3-4-2-2 4 4 7v27Z',brown)+line('M9 16v6m0 5v13M6 6l3-3 4 1',gold)+line('M5 19l8-3m-8 6 8-3','#78e7ff',1.8),
 p('M1 13l8-5 8 5-1 13-7 8-7-8Z',gold)+p('M3 15l6-4 6 4-2 11-4 5-4-5Z',base)+p('M4 16l5 2 5-2-2 7-3 3-3-3Z'),
 p('M3 11h12v19H3z',white)+line('M5 16h7m-7 4h8m-8 4h5',brown)+line('M2 11h14M2 30h14',gold,3)+gem(10,26,2,'#ca574a'),
 rod+p('M9 1l5 7-5 7-5-7Z')+gem(9,8,2.5,'#ff6ab3')+line('M6 14h6M7 30h4',gold,2),
 p('M2 8l10 1q-7 14 4 21Q1 30 2 8Z',white)+line('M2 11h9m-8 4h6',gold,2),
 rod+p('M8 0q0 5-6 10-1 9 7 9 10-2 5-15l-2 6Z','#ff612e')+p('M9 8l4 8-4 3-4-4Z',white),
 p('M1 19h16l-3 10H4Z',brown)+line('M2 20Q8 4 16 20M2 23h14M4 26h10',gold,1.7)+gem(6,17,3,'#d6873e')+gem(12,18,3,'#d6873e')+line('M3 21l11-1','#9de5ee',2),
 line('M7 26Q-2 20 5 10Q14 4 15 17T4 25Q1 13 8 13T10 26L4 39','#fe404e',2.5)+line('M8 26l6 9','#ff9097',1.8),
 rod+p('M2 3Q8 8 14 5l2 9-6-2-8 5Z','#bdcce1')+line('M3 5v10M13 6l2 7'),
 rod+p('M9 20L1 10l4-8 5 6 4-6 3 8Z','#7ec577')+line('M9 18V7M8 16l-5-7m7 7 5-8',white),
 p('M5 15h8l-3 22H8Z',brown)+p('M9 1l3 8 2-5q4 8-5 13-10-4-4-12l1 5Z','#ff8c32')+line('M4 16h10m-9 3h8',gold,2),
 rod+p('M9 0l3 9h-2v4l6-6-2 8-4 2H8l-6-2L0 7l8 6V9H6Z','#b3f4ff')+line('M8 22Q0 20 6 16',accent,2),
 line('M9 9L2 22h14L9 9M9 10v12',gold)+p('M1 21h16l-5 7H6z')+line('M7 17Q0 12 5 7m6 9q6-5 2-10',white,1.4),
 p('M3 4l6 1-2 4 4 1-2 3 4 1-3 3 3 2-3 3 2 12-3 3L6 21 2 12Z',white)+line('M8 25l4-1m-4 4 4-1',brown,2),
 gem(9,19,8,brown)+gem(9,19,6,white)+line('M3 14l-1-3m13 3 1-3M4 25l-2 5m12-5 2 5',accent,2)+gem(9,19,2),
 rod+p('M9 15Q-5 11 2 5L9 11Q14 2 17 6L10 15Z','#65c689')+gem(9,5,4,white)+gem(9,5,2),
 line('M4 1Q27 18 4 37',gold,3)+line('M4 1V37M0 18H17')+p('M17 18L12 14V22Z',accent),
 p('M3 7H15V30H3Z',white)+line('M1 6H17M1 31H17',brown,3)+line('M6 13H12M6 17H11M6 21H13',base),
 line('M4 2Q-2 14 8 11Q15 7 11 2M8 9L9 16M10 14Q1 19 10 24Q20 18 10 14M10 22L9 30M6 29Q-1 39 12 39L15 31',gold,3)+gem(9,18,2)
 ]
 sigCache.push(...arms)
 return sigCache[i]
}
// Skill rooms and companion profiles use the same full-size actor as the battlefield.
function previewActor136(i,awake=false){
 return figure(i,false,awake,true,true)
}
function figure(i,mini=false,awake=bondLevel(i)===4,preview=false,battle=false){
 awake=awake||!preview&&stars26(i)===6
 if(i===5&&battle&&!mini&&!s.simple&&typeof david133==="function")return david133(awake)
 // Keep the original compact icons and David illustration in collection views.
 if(!s.simple&&(battle||!mini&&i!==5)&&typeof companionArt56==='function')return companionArt56(i,mini,awake,stars26(i))
 if(i===5)return davidPortrait52(mini,awake,stars26(i))
 const [weapon,,,look,cloth,hair]=signatures[i],c=allies[i][7]
 const ink='#19162d',trim='#ffdf96',skin=['#e1a074','#bd7954','#d69564','#eab084'][i%4]
 const shape=(d,fill,edge=false)=>`<path fill="${fill}" ${edge?'stroke="#19162d" stroke-width="1.2" stroke-linejoin="round"':''} d="${d}"/>`
 const royal=['king','queen'].includes(look),soldier=['rome','helm'].includes(look),long=['wild','locks','veil','queen','elder'].includes(look)
 const beard=[0,3,4,7,9,11,12,13,15,17,18,19,21,23,24,26,28,31].includes(i)
 const hat=royal?shape('M21 17L18 5l9 6 6-10 6 10 9-6-3 12Z',trim,true)+shape('M33 7l3 5-3 4-3-4Z',c):
 soldier?shape('M23 9V5h6V2h11v3h6v5H34v5Z',c,true)+shape('M18 20v-6l6-7h16l7 7v6h-4v7h-3v-9H25v9h-4v-7Z','#96a6bc',true)+shape('M31 6h4v13h-4zM20 14h25v2H20z',trim):
 look==='veil'?shape('M15 38l3-24 6-8 12-3 10 7 5 30-9-4V18l-9-7-10 9v15Z',c,true)+shape('M19 25l4-13 12-6-10 8Z','#fff3c7'):
 look==='turban'||look==='court'?shape('M19 17l2-9 15-5 9 4 2 10-11-3Z',c,true)+shape('M20 14l21-7-12 7zM41 12h3v19h-3Z',trim):
 look==='leaf'?shape('M18 11l9 2-3-7 9 6 7-7v7l8-3-8 8H22Z',c,true):
 look==='sail'||look==='band'?shape('M18 12h27v5H18zM43 17l10 2-6 4Z',c,true)+shape('M20 13h20v1H20z',trim):
 look==='curl'?shape('M18 18V9h5V6h6V3h7v3h7v3h4v10l-5-5-5 4-4-4-6 5-2-4Z',hair,true)+shape('M22 11h5V8h5v2h-4v3h-6Z','#f8b570'):
 look==='bald'?shape('M23 15V9h4V6h11v3h4v6Z',skin):''
 let detail=''
 if(look==='stripe')detail=['#fd7756','#f9d268','#82d2d4','#aa89f2','#d14a6e'].map((v,k)=>shape('M'+(20+k*5)+' 35h4v24h-4Z',v)).join('')
 if(look==='locks')detail=Array.from({length:7},(_,k)=>shape('M'+(k<4?14+k*2:43+(k-4)*2)+' 15v'+(20+k%3*4)+'h2V15Z',hair,true)).join('')
 if(look==='wild')detail=shape('M16 37l5-8 4 5 4-3 4 4 5-4 3 4 5-2 4 8-10-2-5 4-8-5-6 4Z','#b88353',true)
 if(soldier)detail=shape('M18 32h27l-4 16H24Z','#657489',true)+shape('M21 34h21v2H21zm2 4h18v2H23zm2 4h14v2H25z',trim)
 const ornament=[
 'M22 37l11 8 10-8-10 5ZM29 50l4 7 4-7Z','M18 54h8v2h-8zm2-3h2v8h-2z','M26 35l7-4 5 5-5-2Z','M22 40l17 16-15-9z','M28 33l5-4 5 4-5 3Z','M40 40l-16 14 2 1 16-13Z','M26 54h13v3H26z','M19 32l8 4-8 1zm26 0-6 4 6 1Z','M22 50h6v7h-6zm16 2h4v4h-4z','M35 32l7-2-3 5Z',
 'M26 39l-4-7 7 5z','M21 39h7v1h-7zm2 3h7v1h-7Z','M40 35l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z','M20 50l5 2 4-2-4 5zm16 2 4-2 5 1-5 4Z','M38 36l4 3-3 5-3-5Z','M27 37l13-6-9 8Z','M19 52l13 4 12-4-12 7Z','M22 40h3v5h-3zm17-1h3v6h-3Z','M21 50l4 2-2 5zm18 0 4 2-2 5Z','M23 50l9 4 8-4-8 7Z',
 'M40 36h3v21h-3z','M20 40l7 2-4 1z','M24 40l5 2-5 2-2-3z','M35 32l7 3-1 4Z','M21 52q6-6 12 1l-4-1 3 4-6-2Z','M22 53h20v1H22zm1 3h19v1H23Z','M15 38h6v3h-6zm29 0h6v3h-6z','M19 52l5 3 5-3 5 3 5-3 6 3-6 1-5 2-5-2-5 2Z'
 ,'M24 39h16v5H24zm2 13h12v3H26Z','M21 35l18 22h4L24 35Z','M34 41l4-4 4 4-4 4Z','M21 51l6 4 6-4 6 4 5-4-5 8-6-4-6 4Z'
 ][i]

 const width=[4,7,26,28].includes(i)?1.1:[1,2,5,8,17,30].includes(i) ? .88 : 1
 const star=stars26(i)
 const graphic=`${star===6?halo27(i):''}<g transform="translate(32 0) scale(${width} 1) translate(-32 0)">
 ${awake?mantle19(i,c)+aura40(i):''}
 <path class="cape19" d="M21 30L8 53l6-2-3 9 17-6 17 4 11-3-9-6 4 1-9-21Z" fill="${cloth}" stroke="${c}" stroke-width="1"/>
 <ellipse cx="32" cy="66" rx="23" ry="3" fill="#101025" opacity=".6"/>
 ${shape('M22 49h21v17h-10v-8h-3v8H19v-4h3Z','#563748',true)}
 ${shape('M20 61h9v2h-9zm15 0h8v2h-8Z',trim)}
 ${shape('M20 31h25l8 28-10 3H20l-7-3Z',cloth,true)}
 ${shape('M24 32h17l6 27-12 2-6-2-11 1Z',c,true)}
 ${shape('M29 35h7l4 24h-9Z','#fff0c5')}
 ${shape('M28 45l-4 12H20l4-10zm8 0 8 12h-4Z',cloth)}
 ${shape('M21 30l-6 3-4 14 7 4 5-12 19-2 3 13 9-4-7-15Z',cloth,true)}
 ${shape('M42 34l5 1 5 10-5 1zm-24 0 3 1-4 10h-4Z',c)}
 ${shape('M46 46h6v6h-6zm-34-2h5v6h-5Z',skin,true)}
 ${detail}
 ${star>=3?shape('M14 32l7-5 9 8-9-2-6 6zm36 0-7-5-9 8 9-2 6 6Z',trim,true):''}
 ${star>=5?shape('M22 52l8 8-13-2zm20 0-8 8 13-2Z',trim):''}
 ${shape(ornament,i===20?'#ff405e':trim)}
 ${shape('M20 45h24v4H20Z','#723d32',true)}
 ${shape('M29 44h7v6h-7Z',trim,true)}
 ${shape('M32 45l2 2-2 2-2-2Z',cloth)}
 ${shape('M18 31l5-3 11 6 10-6 3 5-13 6Z',royal?'#ffcc68':cloth,true)}
 ${shape('M21 34l12 5 10-6-8 9h-4Z',trim)}
 ${shape('M19 22V12l6-6 12-2 9 7v'+(long?'24l-10-5H24l-7 5Z':'12Z'),hair,true)}
 ${shape('M21 16l11-6 11 5v11l-5 5H26l-5-5Z',skin,true)}
 ${shape('M23 18l8-5 8 3-2 10H24Z','#ffcf9b')}
 ${faceDetail19(i,hair,ink,awake)}
 <g class="eyes19">${shape('M26 22h3v4h-3zm9 0h3v4h-3Z',ink)}
 ${shape('M26 22h1v1h-1zm9 0h1v1h-1Z','#fff')}</g>
 ${beard?shape('M21 24l5 3h13l4-3-2 8-8 '+(['elder','turban'].includes(look)?'8':'3')+'-10-4Z',hair,true)+shape('M28 28h9v1h-9Z','#a27458'):shape('M30 27h5v1h-5Z','#a94d47')}
 ${hat}
 ${!hat?shape('M19 17l3-9h19l5 9-7-3-4 3-6-4-3 3Z',hair):''}
 ${awake?shape('M19 35l12 7 14-8-6 9-7 2-8-2Z',trim,true)+regalia19(i,c)+aura40(i,true):''}
 </g><g style="--glint:${c}" class="held grade27-${star} ${exalt27(i)?'ascended27':''} ${awake?'awakened24':''}" transform="translate(4 17) scale(1.12)">${sigArt(i)}</g>
 ${shape('M10 44h7v5h-7Z',skin,true)}
 ${shape('M10 45h6v1h-6Z','#ffe1bd')}
 ${signatureRank(i)>0?shape('M6 10l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z',trim):''}`
 return `<svg class="${mini?'friend':'traveler'}" viewBox="${mini?'9 1 46 49':'0 0 61 70'}" role="img" aria-label="${allies[i][0]} · ${weapon}" shape-rendering="crispEdges">${graphic}</svg>`
}
function davidPortrait52(mini,awake,star){
 const c=allies[5][7]
 return `<svg class="${mini?'friend':'traveler'} heroComic52${awake?' awakened24':''}" viewBox="${mini?'9 1 46 49':'0 0 61 70'}" role="img" aria-label="다윗 · 물매" data-art="action-comic">
 ${star===6&&!mini?halo27(5):''}${awake&&!mini?mantle19(5,c)+aura40(5):''}
 ${mini?'':'<ellipse cx="31" cy="66.4" rx="21" ry="2.5" fill="#0d0b1c" opacity=".57"/>'}
 <image href="/comic-david52.webp" x="${mini?-10:1}" y="${mini?-2:1}" width="${mini?74:59}" height="${mini?120:66}" preserveAspectRatio="xMidYMid meet"/>
 ${awake&&!mini?'<path d="M13 56Q7 42 14 30M48 56Q55 40 48 28M19 65Q31 69 43 65" fill="none" stroke="#ffd182" stroke-opacity=".8" stroke-width=".7"/>'+aura40(5,true):''}</svg>`
}
function signatureDetail(i,selected=0){return profile42(i,selected)}
function viewSignature(i){
 const el=document.getElementById('moment')
 const same=el.open&&el.classList.contains('companion42')&&el.dataset.companion42===String(i)
 const selected=same?Number(el.dataset.compTab42)||0:0
 if(typeof disposeCompanionViewer230==='function')disposeCompanionViewer230(el)
 el.className='signatureInfo companion42'+(typeof companionKits230!=='undefined'&&companionKits230[i]?' companionShowroomDialog230':'')
 el.dataset.companion42=i
 el.dataset.compTab42=selected
 el.style.setProperty('--a',allies[i][7])
 el.innerHTML=signatureDetail(i,selected)
 el.scrollTop=0
 if(!el.open)el.showModal()
 if(typeof mountCompanionViewer230==='function')mountCompanionViewer230(el,i)
}
function forgeSignature(i){
 if(typeof exclusiveSupported257==="function"&&exclusiveSupported257(s,i))return forgeExclusive257(i)
 const p=progression()
 if(!journey().met.includes(i)||signatureRank(i)>=5||p.ore<2)return
 p.ore-=2;p.relicRanks??={};p.relicRanks[i]=signatureRank(i)+1
 go(tab);viewSignature(i)
 document.querySelector('#moment .relicView').classList.add('forgeFlash')
 cue34(document.querySelector('#moment .relicView'),'#ffc76c',[220,440,660,880],true)
 signal34(signatures[i][0]+'　✦　+'+signatureRank(i),'#ffda90')
}
function lobbyGroup(){
 const group=journey().party
 const button=i=>`<button class="allyStand" onclick="greet27(${i},this)" style="--a:${allies[i][7]}">${figure(i)}<span>${allies[i][0]}</span></button>`
 const mid=Math.ceil(group.length/2)
 return `<div class="heroLine">${group.slice(0,mid).map(button).join('')}<button class="playerStand" onclick="openPage(7)">${avatar()}<span>${esc(s.role||'순례자')}</span></button>${group.slice(mid).map(button).join('')}</div>
 <button class="partyEdit" onclick="openPage(12)">${group.length?'덱 편성':'동료 편성'} →</button>`
}

// Only the full-screen Jerusalem terrace uses this framing. Share the source
// portraits and action handlers; never store an entry-animation flag in saves.
let priorLobbyParty129;
function lobbyTerrace129(){
 const group=journey().party,mid=Math.ceil(group.length/2),slots=Math.max(1,mid),key=group.join('/');
 const enter=priorLobbyParty129!==key;priorLobbyParty129=key;
 const seat=(i,idx)=>{
  const isPlayer=i===null,name=isPlayer?(s.role||'순례자'):allies[i][0];
  const depth=isPlayer?0:Math.min(2,idx<mid?mid-idx:idx-mid);
  const art=isPlayer?avatar():figure(i);
  return `<button type="button" class="lobbySeat129 ${isPlayer?'playerStand lobbyLead129':'allyStand'}"
   ${isPlayer?'onclick="openPage(7)"':'onclick="greet27('+i+',this)" data-lobby-ally="'+i+'"'}
   aria-label="${esc(isPlayer?name+' · 내 캐릭터':name)}" style="--depth129:${depth};--order129:${idx};--column129:${isPlayer?slots+1:idx+1}">
   <i class="lobbyFigure129" aria-hidden="true"><i class="lobbyGround129"></i>${art}</i>
   <span class="lobbyName129">${esc(name)}</span></button>`
 };
 return `<div class="heroLine${enter?' lobbyEntry129':''}" role="group" aria-label="예루살렘 동료 편성" style="--slots129:${slots}">
 ${group.slice(0,mid).map(seat).join('')}${seat(null,mid)}${group.slice(mid).map((i,n)=>seat(i,mid+n+1)).join('')}</div>`
}
