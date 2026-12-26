// Optional controls live only on the candidate 5v6 route. Existing per-skill
// animation logic and user audio mute are untouched; only transient SFX stop.
import {createPlayback216} from './playback216.js'
export function wrapBattle216(raw){
 let listener=null,teardown=null,frameListener=null
 const ctl=createPlayback216(raw,{change:s=>{listener?.(s);frameListener?.(s)}})
 return {...raw,playback216:ctl,
  select:ctl.manualSelect,selectAlly:ctl.manualAlly,cast:ctl.manualCast,update:ctl.advance,reset:ctl.retry,
  bindControls216(fn,cleanup){listener=fn;teardown=cleanup;fn(ctl.state())},
  watchFrame216(fn){frameListener=fn;fn(ctl.state());return ()=>{if(frameListener===fn)frameListener=null}},
  dispose(){if(ctl.state().closed)return;ctl.dispose();teardown?.();listener=teardown=frameListener=null;raw.dispose()}
 }
}
export function mountPlaybackUi216(game,doc=document,win=window,authority234=null){
 const p=game.playback216,head=doc.querySelector('#modeActions210'),menu=doc.querySelector('#arenaMenu'),panel=doc.querySelector('#menuPanel')
 if(!head||!menu||!panel)return
 doc.body.classList.add('team216')
 const make=(id,label)=>{const e=doc.createElement('button');e.id=id;e.type='button';e.textContent=label;return e}
 const group=doc.createElement('div');group.id='playback216';group.setAttribute('role','group');group.setAttribute('aria-label','전투 재생')
 const auto=make('auto216','자동'),speed=make('speed216','1×'),pause=make('pause216','전투 일시정지')
 group.append(auto,speed);head.insertBefore(group,menu);panel.prepend(pause)
 // Animate newly triggered popups at the selected rate (adapter owns creation);
 // update the ones still running if speed, pause, or visibility changes mid-hit.
 function sync(s){
  auto.textContent=s.auto?'자동 켬':'자동 끔';auto.setAttribute('aria-pressed',String(s.auto));auto.setAttribute('aria-label','자동 전투 '+(s.auto?'켜짐: 눌러서 끄기':'꺼짐: 눌러서 켜기'));auto.title=auto.getAttribute('aria-label')
  speed.textContent=s.speed+'×';speed.setAttribute('aria-pressed',String(s.speed===2));speed.setAttribute('aria-label','전투 속도 '+s.speed+'배: 눌러서 전환');speed.title=speed.getAttribute('aria-label')
  pause.textContent=s.paused?'전투 재개':'전투 일시정지';pause.setAttribute('aria-pressed',String(s.paused));menu.classList.toggle('paused216',s.paused)
  for(const bar of doc.querySelectorAll('#bars .hp'))for(const anim of bar.getAnimations?.({subtree:true})??[]){
   if(anim.playState==='finished'||anim.playState==='idle')continue
   anim.playbackRate=s.speed
   if(s.frozen&&anim.playState!=='paused')anim.pause?.();else if(!s.frozen&&anim.playState==='paused')anim.play?.()
  }
 }
 const officialPrefs=()=>{if(!authority234)return;const {auto,speed}=p.state(),r=authority234.send('prefs',{auto,speed});if(!r?.ok&&r?.reason==='stale')authority234.discard?.()}
 auto.onclick=()=>{if(!p.state().auto&&!game.samson.sound.muted()){game.samson.sound.unlock?.();game.samson.sound.prepare?.()}p.setAuto(!p.state().auto);officialPrefs()}
 speed.onclick=()=>{p.setSpeed(p.state().speed===1?2:1);officialPrefs()}
 pause.onclick=()=>p.setPaused(!p.state().paused)
 const visibility=()=>p.setHidden(!!doc.hidden),hide=e=>{if(e.persisted)p.setHidden(true)},show=()=>visibility()
 doc.addEventListener('visibilitychange',visibility);win.addEventListener('pagehide',hide);win.addEventListener('pageshow',show)
 game.bindControls216(sync,()=>{doc.removeEventListener('visibilitychange',visibility);win.removeEventListener('pagehide',hide);win.removeEventListener('pageshow',show);group.remove();pause.remove();doc.body.classList.remove('team216');menu.classList.remove('paused216')})
 if(authority234?.prefs){p.setSpeed(authority234.prefs.speed);p.setAuto(authority234.prefs.auto)}
 visibility()
}
