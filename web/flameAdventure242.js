// v242 · actual Adventure/Story presentation, not a new geography or route.
// The existing map SVG paths, coordinates, illustrations, state and all
// original stage-selection / mission handlers remain the source of truth.
const flameAdventureScreens242=Object.freeze({3:['시련의 문','DUNGEONS',3,'던전'],8:['성경 지도','WORLD MAP',8,'지도'],10:['믿음의 여정','STORY',10,'스토리']})
const flameAdventureScope242=t=>!s.simple&&Object.hasOwn(flameAdventureScreens242,t)&&(t!==8||!journey().fight)
const flameAdventureFrameBefore242=gameFrame20,flameAdventureSidesBefore242=sides18,flameAtlasBefore242=atlas,flameCampaignBefore242=campaign,flameCaptionBefore242=caption22,flameDungeonBefore242=gatePage26
gameFrame20=function(t){return flameAdventureScope242(t)?flameFrame241(t,flameAdventureScreens242[t]):flameAdventureFrameBefore242(t)}
sides18=function(){
 flameAdventureSidesBefore242()
 if(flameAdventureScope242(tab)){const b=byId('wings18');if(b){b.textContent='상태';b.setAttribute('aria-label','상태 · 빠른 이동')}}
}
atlas=function(){
 const original=flameAtlasBefore242()
 if(!flameAdventureScope242(8))return original
 // Retain every actual map pixel/coordinate and original button as generated
 // by atlas(). Put the map ahead of its old long party/history list. Move the
 // exact existing city selector into the command heading, so it also remains
 // accessible on a narrow screen without changing any geographic location.
 const start=original.indexOf('<section class="atlas">')
 if(start<0)return original
 const raw=original.slice(0,start),map=original.slice(start)
 const selector=raw.match(/<label class="quickPlace">[\s\S]*?<\/label>/)?.[0]||''
 const info=selector?raw.replace(selector,''):raw
 const j=journey(),known=places.filter((_,i)=>j.wins.includes(i)).length
 return '<div class="flameAtlas242"><div class="mapCommand242 frame240"><div class="mapCommandTitle242"><small>THE CALLING · WORLD MAP</small><h1>성경 지도</h1><span>시련 승리 <b class="number240">'+known+' / '+places.length+'</b></span></div><div class="mapQuick242">'+selector+'</div></div>'+
 map+
 '<details class="mapExtras242 frame240"><summary>동료 편성 · 원래 시련 기록</summary><div>'+info+'</div></details></div>'
}
caption22=function(i){
 const original=flameCaptionBefore242(i)
 if(s.simple)return original
 const f=journey().fight,p=progression(),now=i<=p.chapter,stageAction=i===0?'openEdenStages106()':'openRegion110('+i+')'
 return original
 .replace('<button onclick="openPage(8)">','<button class="routePrimary242" onclick="openPage(8)">')
 .replace('<button onclick="'+stageAction+'">','<button class="'+(!f&&now?'routePrimary242':'routeSecondary242')+'" onclick="'+stageAction+'">')
}
campaign=function(){
 const original=flameCampaignBefore242()
 if(!flameAdventureScope242(10))return original
 // Keep the original 12-point route and original region captions exactly,
 // with the original compact chapter progress, native dungeon, stage, boss,
 // replay, raid/trip, biblical-scene, and requirements handlers.
 return '<div class="flameStory242">'+original+'</div>'
}
gatePage26=function(){
 const html=flameDungeonBefore242()
 return flameAdventureScope242(3)?'<div class="flameDungeon242">'+html+'</div>':html
}
// Short portrait/landscape dialogs keep the original 740px art and all ten
// fixed positions in their own two-axis scroller. The original selector and
// horizontal recenter run first; only that pane's vertical scroll is adjusted
// when needed (never canonical state, node order, document or dialog scroll).
const flameEdenSelectBefore242=selectEdenNode107
selectEdenNode107=function(n,focus=true){
 flameEdenSelectBefore242(n,focus)
 const dialog=byId('edenStages106')
 if(!dialog?.open)return
 const pane=dialog.querySelector('.edenMapPan107'),node=dialog.querySelector('.edenRouteNode107[aria-pressed="true"]')
 if(!pane||!node||pane.scrollHeight<=pane.clientHeight+2)return
 const a=pane.getBoundingClientRect(),b=node.getBoundingClientRect()
 if(b.top<a.top+18||b.bottom>a.bottom-20)pane.scrollTop+=b.top+b.height*.5-a.top-pane.clientHeight*.5
}
// Geographic trials uniquely refresh #panel in place (drawTrip), unlike the
// other battle routes which call go(8). Change only the visible shell on that
// transition, keeping the original drawTrip/migrate/save/scroll behavior once.
const flameDrawTripBefore242=drawTrip
drawTrip=function(scroll=false){
 const swap=tab===8&&!s.simple&&!exhibition56&&Boolean(app.querySelector('.flameHeader241'))!==flameAdventureScope242(8)
 if(swap){app.innerHTML=gameFrame20(8);renderTimer()}
 flameDrawTripBefore242(scroll)
 if(swap){tickHud20();mount62()}
}
