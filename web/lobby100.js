// Browser-local BGM preference. This never changes the game's SFX or saves.
const bgmTracks101={
 lobby:{title:'Grace in the Ruins',src:'grace-in-the-ruins100.mp3',id:'lobbyTrack100',volume:.34},
 eden:{title:'Where the Giants Fall',src:'where-the-giants-fall101.mp3',id:'edenTrack101',volume:.34}
};
const bgmPref101='callingLobbyMusic100';
let bgmFight101=null,bgmScene101=null,bgmAudio101=null,bgmGesture101=false,bgmPromise101=null;
let lobbyMusic100=false;
try{lobbyMusic100=localStorage.getItem(bgmPref101)==='on';}catch{}
function bgmSceneFor101(page,f){
 return page===9?'lobby':page===8&&f?.mode==='story'&&f.chapter===0&&f.hp>0&&f.enemy>0?'eden':null;
}
function bgmPlaying101(scene){return bgmScene101===scene&&!!bgmAudio101&&!bgmAudio101.paused;}
function bgmTitle101(){return bgmTracks101[bgmScene101]?.title??'배경 음악';}
function lobbyMusicLabel100(){
 return (bgmScene101==='lobby'?'로비 음악':bgmScene101==='eden'?'에덴 전투 음악':'배경 음악')+(lobbyMusic100?' 끄기':' 켜기');
}
function bgmButton101(id,css,content){
 return '<button class="'+css+'" id="'+id+'" data-lobby-music100 aria-label="'+lobbyMusicLabel100()+'" title="'+bgmTitle101()+'" aria-pressed="'+lobbyMusic100+'" onclick="soundSwitch()">'+content+'</button>';
}
function lobbyMusicControls100(){
 for(const id of ['song20','musicToggle','edenMusic101']){
  const button=document.getElementById(id);
  if(!button?.setAttribute)continue;
  button.setAttribute('aria-label',lobbyMusicLabel100());
  button.setAttribute('aria-pressed',String(lobbyMusic100));
  button.title=bgmTitle101();
  if(id==='musicToggle')button.textContent='♪ '+lobbyMusicLabel100();
 }
}
function bgmPause101(){
 bgmPromise101=null;
 if(bgmAudio101&&!bgmAudio101.paused)bgmAudio101.pause();
}
function lobbyMusicUpdate100(explicit=false){
 if(!bgmScene101||!lobbyMusic100||!bgmGesture101||document.hidden){bgmPause101();return;}
 const track=bgmTracks101[bgmScene101];
 if(!bgmAudio101){
  bgmAudio101=document.getElementById(track.id);
  if(!bgmAudio101?.play){bgmAudio101=null;return;}
  bgmAudio101.volume=track.volume;
  if(!bgmAudio101.getAttribute('src'))bgmAudio101.src=track.src;
 }
 if(!bgmAudio101.paused||bgmPromise101)return;
 const play=bgmAudio101.play();
 bgmPromise101=play;
 play?.catch(err=>{
  if(bgmPromise101===play&&explicit&&err.name!=='AbortError'){
   msg(err.name==='NotAllowedError'?'브라우저가 배경 음악 재생을 차단했어. ♪ 버튼을 다시 눌러 줘.':'배경 음악을 불러오지 못했어. 잠시 뒤 다시 눌러 줘.');
  }
 }).finally(()=>{if(bgmPromise101===play)bgmPromise101=null;});
}
function lobbyMusicContext100(scene,fight=null){
 if(scene==='eden'&&fight&&fight!==bgmFight101){
  bgmPause101();
  bgmFight101=fight;
  const current=document.getElementById(bgmTracks101.eden.id);
  if(current?.currentTime>0)current.currentTime=0;
 }
 if(scene!==bgmScene101){bgmPause101();bgmAudio101=null;bgmScene101=scene;lobbyMusicControls100();}
 lobbyMusicUpdate100();
}
function soundSwitch(){
 bgmGesture101=true;
 lobbyMusic100=!lobbyMusic100;
 try{localStorage.setItem(bgmPref101,lobbyMusic100?'on':'off');}catch{}
 lobbyMusicControls100();lobbyMusicUpdate100(true);
}
document.addEventListener('click',event=>{
 if(!event.isTrusted||event.target?.closest?.('[data-lobby-music100]'))return;
 if(bgmGesture101&&(!bgmScene101||bgmPlaying101(bgmScene101)))return;
 bgmGesture101=true;lobbyMusicUpdate100();
},true);
document.addEventListener('visibilitychange',()=>lobbyMusicUpdate100());
window.addEventListener('pagehide',bgmPause101);
window.addEventListener('pageshow',()=>lobbyMusicUpdate100());
