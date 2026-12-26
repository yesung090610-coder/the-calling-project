// Independent armory route: only navigation and presentation. No save/economy changes.
const armoryRoute258=4
const armoryCharacter258=menus.findIndex(([,ids])=>ids.includes(7))
if(armoryCharacter258>=0&&!menus.some(([name])=>name==='무기고')){
 const [name,ids,path]=menus[armoryCharacter258]
 menus[armoryCharacter258]=[name,ids.filter(id=>id!==armoryRoute258),path]
 menus.splice(armoryCharacter258+1,0,['무기고',[armoryRoute258],'M4 4h16v16H4zM7 7l10 10M17 7L7 17M7 7h4M17 7v4'])
}
const navBefore258=navigation
navigation=function(t){
 return navBefore258(t).replace('data-art75="" onclick="openPage(4)"','data-art75="14" onclick="openPage(4)"')
}
const flameNavBefore258=flameNav241
flameNav241=function(t){
 return flameNavBefore258(t).replace(emblem75(undefined),emblem75(14))
}
const lobbyCourtBefore258=court20
court20=function(){
 const html=lobbyCourtBefore258()
 const armory=lobbyJewel240(14,'무기고','onclick="openPage(4)" aria-label="무기고 · 일반 장비와 전용무기"','armoryAction258')
 return html.replace(lobbyJewel240(0,'동료 성장','onclick="openPage(11)"','growthAction240'),armory+lobbyJewel240(0,'동료 성장','onclick="openPage(11)"','growthAction240'))
}
const bagBefore258=bag
function armoryHeader258(){
 const normal=gearEnabled256(s)?s.gear256.items.length:(s.bag?.length||0)+(s.extras59?.length||0)
 const exclusive=exclusiveRecord257(s)
 return '<section class="armoryHub258" aria-label="무기고 관리 메뉴"><div class="armoryHubHeading258"><strong>무기고</strong><small>일반·전용 장비와 동료 장착</small></div><nav class="armoryHubNav258" aria-label="장비 종류">'+
 '<button type="button" aria-current="page" onclick="go(4)">'+flameGem241(14)+'<span><b>일반 장비</b><small>'+normal+'개 보유</small></span></button>'+
 '<button type="button" onclick="openExclusiveInventory257()">'+flameGem241(13)+'<span><b>전용 무기</b><small>'+(exclusive?Object.keys(exclusive.owned).length+'/10':'신규 소환')+'</small></span></button>'+
 '<button type="button" onclick="launch59(\'gear\')">'+flameGem241(9)+'<span><b>동료 장착</b><small>6부위 장비</small></span></button></nav></section>'
}
bag=function(){
 const html=bagBefore258()
 return exhibition56||lockedTab?html:armoryHeader258()+html
}
