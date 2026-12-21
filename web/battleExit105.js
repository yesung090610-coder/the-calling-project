// Each active fight owns its delayed turn cues and battle output. Dropping the
// saved fight also invalidates callbacks that were queued before the player left.
const battleScopes105=new WeakMap();
let battleExitPending105=null;
function battleFight105(){
 return typeof tab!=='undefined'&&tab===8?journey().fight:null;
}
function battleCurrent105(f){
 return !!f&&battleFight105()===f;
}
function battleScope105(f){
 let scope=battleScopes105.get(f);
 if(!scope){scope={timers:new Set(),nodes:new Set(),gain:null};battleScopes105.set(f,scope);}
 return scope;
}
function battleLater105(f,ms,fn){
 if(!f)return setTimeout(fn,ms);
 const scope=battleScope105(f);
 let id;
 id=setTimeout(()=>{
  scope.timers.delete(id);
  if(battleCurrent105(f)&&battleScopes105.get(f)===scope)fn();
 },ms);
 if(id!=null)scope.timers.add(id);
 return id;
}
function battleSoundOut105(bus){
 const f=battleFight105();
 if(!f)return bus.destination;
 const scope=battleScope105(f);
 if(!scope.gain){scope.gain=bus.createGain();scope.gain.connect(bus.destination);}
 return scope.gain;
}
function battlePulse105(source,node,ms){
 const f=source?.closest?.('.arena')?battleFight105():null;
 if(!f){setTimeout(()=>node.remove(),ms);return;}
 const scope=battleScope105(f);scope.nodes.add(node);
 battleLater105(f,ms,()=>{scope.nodes.delete(node);node.remove();});
}
function stopBattle105(f){
 if(typeof stopMosesSnake158==='function')stopMosesSnake158(f);
 if(typeof stopMosesWind157==='function')stopMosesWind157(f);
 if(typeof stopMosesBattle144==='function')stopMosesBattle144(f);
 const scope=battleScopes105.get(f);
 if(scope){
  scope.timers.forEach(clearTimeout);
  scope.nodes.forEach(node=>node.remove());
  // Disconnect only the battle bus. Lobby music and unrelated effects are separate.
  scope.gain?.disconnect();
  battleScopes105.delete(f);
 }
 const board=document.querySelector('.arena');
 for(const motion of board?.getAnimations?.({subtree:true})??[])motion.cancel();
 autoTarget=null;manualAim38=null;selected43=null;nextTurn=0;
}
// Persist progression, not the transient battle. Never mutate the live object when saving.
function progressOnly126(game){
 if(!game?.journey?.fight)return game;
 return {...game,journey:{...game.journey,fight:null}};
}
// Old saves may contain a battle. Preserve route entitlements from older versions,
// but never restore its HP, turn, timers, or result modal.
function restoredProgress126(game){
 const f=game?.journey?.fight;
 if(!f)return game;
 if(game.progress){edenMigrate106(game.progress,f);regionMigrate110(game.progress,f);}
 return progressOnly126(game);
}
function leavingBattle126(continueTo){
 if(exhibition56||!battleFight105())return false;
 requestBattleExit105(continueTo);
 return true;
}
function finishBattleExit105(f,destination){
 const j=journey();
 if(!f||j.fight!==f)return;
 stopBattle105(f);
 j.fight=null;
 lobbyMusicContext100(null);
 // Save the cleared encounter immediately, before rendering its destination.
 // Rehearsals are in memory only and cannot overwrite an account save.
 save();
 if(exhibition56){location.href='/';return;}
 if(typeof destination==='function'){destination();return;}
 if(destination!=='origin'){openPage(9);return;}
 if(tower27(f)){openPage(3);return;}
 if(dungeon26(f)){gate26=f.depth;openPage(3);return;}
 if(f.practice){openPage(12);return;}
 if(f.mode){openPage(10);return;}
 chosen=f.i;drawTrip(true);
}
function requestBattleExit105(destination='lobby'){
 const f=battleFight105();
 if(lockedTab||battleExitPending105)return;
 if(!f){if(destination==='lobby'&&!exhibition56)openPage(9);return;}
 const active=!!(f.hp&&f.enemy),busy=document.querySelector('.arena[aria-busy="true"]');
 if(!active&&!busy){finishBattleExit105(f,destination);return;}
 const box=document.getElementById('battleExit105');
 if(!box?.showModal)return;
 battleExitPending105={fight:f,destination};
 box.querySelector('#battleExitBody105').textContent=active?'나가면 이 전투는 종료되고 보상을 받을 수 없어.':'전투 화면을 닫을까? 이미 확정된 결과는 유지돼.';
 try{box.showModal();}catch{battleExitPending105=null;}
}
function closeBattleExit105(confirmed){
 const pending=battleExitPending105;
 if(!pending)return;
 battleExitPending105=null;
 document.getElementById('battleExit105')?.close();
 const f=pending.fight;
 if(!battleCurrent105(f))return;
 if(confirmed){finishBattleExit105(f,pending.destination);return;}
 // No new auto action can begin while confirmation is open. On return take
 // a fresh beat rather than spending time accumulated behind the dialog.
 nextTurn=Date.now()+(fastMode?500:1000);
 if((!f.enemy||!f.hp)&&!document.querySelector('.arena[aria-busy="true"]'))announceOutcome39(f);
}
