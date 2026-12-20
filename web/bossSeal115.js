// Map decoration only: defer stage classification to the same existing predicate
// used by the story encounter pipeline. Never infer a boss from its label/position.
function mapBoss115(chapter,n){
 return slot110(n) && !prepStage110({mode:'story',chapter,...(chapter===0?{edenStage106:n}:{regionStage110:n})});
}
function bossInsignia115(){
 return '<i class="sealAtmos115" aria-hidden="true"><i></i><i></i><i></i></i>'+
 '<i class="sealBadge115" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="M12 1.7c-5.5 0-9.3 3.6-9.3 8.9 0 3.3 1.3 5.4 4.6 6.5l.6 3.8 2.2.7.3-2.6h1l.2 2.9h1.6l.2-2.9h1l.4 2.5 1.8-.6.5-3.8c3.1-1.1 4.5-3.5 4.5-6.6 0-5.1-4-8.8-9.6-8.8ZM5.5 9.2l5.4 1.7c-.4 2.3-1.2 3-2.8 3.1-2.1.1-3.1-1.9-2.6-4.8Zm13 .1c.6 2.8-.5 4.7-2.5 4.7-1.7 0-2.5-1-2.9-3.1l5.4-1.6Zm-6.4 3.6-1.6 3.8 1.6-.6 1.6.6-1.6-3.8Z"/></svg>BOSS</i>';
}
