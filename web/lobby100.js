// Browser-local BGM preferences. Game saves and effects use separate controls.
const bgmTracks101={
 theme:{title:'THE CALLING 테마곡',src:'the-calling-theme102.mp3',id:'lobbyTrack100'},
 grace:{title:'Grace in the Ruins',src:'grace-in-the-ruins100.mp3',id:'lobbyTrack100'},
 valley:{title:'The Valley and the Way',src:'the-valley-and-the-way104.mp3',id:'lobbyTrack100'},
 eden:{title:'Where the Giants Fall',src:'where-the-giants-fall101.mp3',id:'edenTrack101'}
};
const bgmPref101='callingLobbyMusic100',bgmVolumeKey102='callingBgmVolume102',bgmListKey102='callingLobbyList102';
const bgmLobbyOrder104=['theme','grace','valley'];
const bgmModes102={alternate:'세 곡 번갈아 재생',grace:'Grace in the Ruins만',theme:'THE CALLING 테마곡만',valley:'The Valley and the Way만'};
let bgmFight101=null,bgmScene101=null,bgmAudio101=null,bgmGesture101=false,bgmPromise101=null;
let lobbyMusic100=false,bgmVolume102=34,bgmMode102='alternate',bgmLobbyTrack102='theme',bgmGainBus102=null;
const bgmGainByAudio102=new WeakMap();
function bgmStore102(key,value){try{localStorage.setItem(key,String(value));}catch{}}
try{
 lobbyMusic100=localStorage.getItem(bgmPref101)==='on';
 const volume=localStorage.getItem(bgmVolumeKey102),mode=localStorage.getItem(bgmListKey102);
 if(volume!=null&&/^\d{1,3}$/.test(volume))bgmVolume102=Math.min(100,Number(volume));
 if(Object.hasOwn(bgmModes102,mode))bgmMode102=mode;
 if(bgmMode102!=='alternate')bgmLobbyTrack102=bgmMode102;
}catch{}
function bgmSceneFor101(page,f){
 return page===9?'lobby':page===8&&f?.mode==='story'&&f.chapter===0&&f.hp>0&&f.enemy>0?'eden':null;
}
function bgmPlaying101(scene){return bgmScene101===scene&&!!bgmAudio101&&!bgmAudio101.paused;}
function bgmTrack102(){return bgmTracks101[bgmScene101==='lobby'?bgmLobbyTrack102:bgmScene101];}
function bgmTitle101(){return bgmTrack102()?.title??'배경 음악';}
function lobbyMusicLabel100(){
 return (bgmScene101==='lobby'?'로비 음악':bgmScene101==='eden'?'에덴 전투 음악':'배경 음악')+(lobbyMusic100?' 끄기':' 켜기');
}
function bgmButton101(id,css,content){
 return '<button class="'+css+'" id="'+id+'" data-lobby-music100 aria-label="'+lobbyMusicLabel100()+'" title="'+bgmTitle101()+'" aria-pressed="'+lobbyMusic100+'" onclick="soundSwitch()">'+content+'</button>';
}
function bgmSettings102(){
 return '<fieldset class="bgmSettings102"><legend>배경 음악</legend>'+
  '<label class="bgmToggle102"><input type="checkbox" id="bgmEnable102" data-lobby-music100 '+(lobbyMusic100?'checked ':'')+'onchange="bgmSetEnabled102(this.checked)"> 배경 음악 켜기</label>'+
  '<div class="bgmLevel102"><label for="bgmVolume102">볼륨</label><output id="bgmLevel102" for="bgmVolume102">'+bgmVolume102+'%</output></div>'+
  '<input id="bgmVolume102" aria-valuetext="'+bgmVolume102+'%" type="range" min="0" max="100" step="1" value="'+bgmVolume102+'" oninput="bgmSetVolume102(this.value)">'+
  '<label for="bgmMode102">로비 재생곡</label><select id="bgmMode102" onchange="bgmSetList102(this.value)">'+
  Object.entries(bgmModes102).map(([value,label])=>'<option value="'+value+'"'+(bgmMode102===value?' selected':'')+'>'+label+'</option>').join('')+
  '</select><p class="bgmTrack102" id="bgmNow102" role="status">'+(lobbyMusic100?'선택한 곡: '+bgmTitle101():'배경 음악 꺼짐')+'</p></fieldset>';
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
 const enable=document.getElementById('bgmEnable102'),now=document.getElementById('bgmNow102');
 if(enable)enable.checked=lobbyMusic100;
 if(now){
  const title=bgmTrack102()?.title??bgmTracks101[bgmLobbyTrack102].title;
  now.textContent=lobbyMusic100?'선택한 곡: '+title:'배경 음악 꺼짐';
 }
}
function bgmApplyVolume102(audio){
 if(!audio)return;
 const v=bgmVolume102/100;
 audio.muted=v===0;
 // Use a separate BGM gain node only if this browser ignores the media
 // volume property. Do not route battle effects through this bus.
 let gain=bgmGainByAudio102.get(audio);
 if(!gain){
  try{audio.volume=v;}catch{}
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(Ctx&&Math.abs(audio.volume-v)>.015){
   try{
    bgmGainBus102??=new Ctx();
    gain=bgmGainBus102.createGain();
    bgmGainBus102.createMediaElementSource(audio).connect(gain);
    gain.connect(bgmGainBus102.destination);
    bgmGainByAudio102.set(audio,gain);
   }catch{gain=null;}
  }
 }
 if(gain){
  gain.gain.value=v;
  if(bgmGainBus102.state==='suspended')bgmGainBus102.resume()?.catch(()=>{});
 }
}
function bgmPause101(){
 bgmPromise101=null;
 if(bgmAudio101&&!bgmAudio101.paused)bgmAudio101.pause();
}
function lobbyMusicUpdate100(explicit=false){
 if(!bgmScene101||!lobbyMusic100||!bgmGesture101||document.hidden){bgmPause101();return;}
 const track=bgmTrack102();
 if(!bgmAudio101){
  bgmAudio101=document.getElementById(track.id);
  if(!bgmAudio101?.play){bgmAudio101=null;return;}
 }
 const audio=bgmAudio101;
 audio.loop=bgmScene101==='eden'||bgmMode102!=='alternate';
 if(audio.getAttribute('src')!==track.src){bgmPause101();audio.src=track.src;}
 bgmApplyVolume102(audio);
 if(!audio.paused||bgmPromise101)return;
 const play=audio.play();
 bgmPromise101=play;
 play?.catch(err=>{
  if(bgmPromise101===play&&explicit&&err.name!=='AbortError'){
   msg(err.name==='NotAllowedError'?'브라우저가 배경 음악 재생을 차단했어. ♪ 버튼을 다시 눌러 줘.':'배경 음악을 불러오지 못했어. 잠시 뒤 다시 눌러 줘.');
  }
 }).finally(()=>{if(bgmPromise101===play)bgmPromise101=null;});
}
function bgmLobbyEnded102(audio){
 if(bgmMode102!=='alternate'||!audio.ended||audio.getAttribute('src')!==bgmTracks101[bgmLobbyTrack102].src)return;
 const idx=bgmLobbyOrder104.indexOf(bgmLobbyTrack102);
 bgmLobbyTrack102=bgmLobbyOrder104[(idx+1)%bgmLobbyOrder104.length];
 lobbyMusicControls100();
 if(bgmScene101==='lobby')lobbyMusicUpdate100();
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
function bgmSetEnabled102(on){
 bgmGesture101=true;
 lobbyMusic100=!!on;
 bgmStore102(bgmPref101,lobbyMusic100?'on':'off');
 lobbyMusicControls100();lobbyMusicUpdate100(true);
}
function soundSwitch(){bgmSetEnabled102(!lobbyMusic100);}
function bgmSetVolume102(value){
 if(!/^\d{1,3}$/.test(value))return;
 bgmVolume102=Math.min(100,Number(value));
 bgmStore102(bgmVolumeKey102,bgmVolume102);
 const meter=document.getElementById('bgmLevel102'),input=document.getElementById('bgmVolume102');
 if(meter)meter.textContent=bgmVolume102+'%';
 input?.setAttribute('aria-valuetext',bgmVolume102+'%');
 bgmApplyVolume102(bgmAudio101);
}
function bgmSetList102(mode){
 if(!Object.hasOwn(bgmModes102,mode))return;
 bgmMode102=mode;
 if(mode!=='alternate')bgmLobbyTrack102=mode;
 bgmStore102(bgmListKey102,mode);
 lobbyMusicControls100();
 if(bgmScene101==='lobby')lobbyMusicUpdate100(true);
}
document.addEventListener('click',event=>{
 if(!event.isTrusted||event.target?.closest?.('[data-lobby-music100]'))return;
 if(bgmGesture101&&(!bgmScene101||bgmPlaying101(bgmScene101)))return;
 bgmGesture101=true;lobbyMusicUpdate100();
},true);
document.addEventListener('visibilitychange',()=>lobbyMusicUpdate100());
window.addEventListener('pagehide',bgmPause101);
window.addEventListener('pageshow',()=>lobbyMusicUpdate100());
