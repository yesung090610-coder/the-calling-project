// Story presentation only. Never create or settle a fight in a story callback;
// optional official dismissal mounts the already-created native presentation.
const edenPages130=Object.freeze({
 1:{title:'동산의 첫걸음',ref:'2:8–9',bible:'하나님은 에덴에 동산을 마련하시고, 지으신 사람을 그곳에 두셨다.',game:'동료들이 잎 사이로 난 오솔길에 첫발을 뗀다.'},
 5:{title:'열매 앞에서',ref:'3:1–6',bible:'뱀의 말을 들은 여자가 열매를 따 먹었고, 함께 있던 남편도 먹었다.',game:'동료들 앞에서 가시덩굴이 길을 가로막는다.'},
 10:{title:'에덴의 동쪽',ref:'3:23–24',bible:'하나님은 사람을 동산 밖으로 보내시고, 생명나무로 가는 길을 지키게 하셨다.',game:'전투는 끝났다. 동료들은 불칼 앞에 걸음을 멈춘다.'}
});
const edenEndingShown130=new WeakSet();
function edenStoryKnown130(n,p){
 if(n===10)return p.chapter>0;
 return (n===1||n===5)&&(p.chapter>0||Number(p.edenCleared106||0)>=n||!!bestStage112(0,n,p)||!!((p.edenStorySeen130||0)&(n===1?1:2)));
}
function edenStoryReplayLink130(n,p,f){
 if(exhibition56||f||!edenPages130[n]||!edenStoryKnown130(n,p))return '';
 return '<button type="button" class="edenRecall130" onclick="replayEdenStory130('+n+')">장면 다시 보기 · '+edenPages130[n].title+'</button>';
}
function replayEdenStory130(n){
 const map=document.getElementById('edenStages106');
 if(!map?.open||Number(map.dataset.selected)!==n||lockedTab||crossing21||journey().fight||exhibition56||!edenPages130[n]||!edenStoryKnown130(n,progression()))return;
 showEdenStory130(n,'replay');
}
function edenStoryScope238(f,official=false){return official?!!f?.cinOfficial234&&journey().fight===f&&!lockedTab:battleCurrent105(f)}
function edenStoryEntry130(f,onDismiss=null){
 const n=f?.edenStage106,official=typeof onDismiss==='function';
 if(!edenStory106(f)||f.practice||exhibition56||!edenStoryScope238(f,official)||!(n===1||n===5)||f.turn!==0||f.enemy<=0||f.hp<=0||edenStoryKnown130(n,progression()))return false;
 if(!showEdenStory130(n,'enter',onDismiss))return false;
 const p=progression();p.edenStorySeen130=(p.edenStorySeen130||0)|(n===1?1:2);save();
 return true;
}
function edenStoryEnding130(f,official=false){
 if(!edenStoryScope238(f,official)||!edenStory106(f)||f.edenStage106!==10||f.front44?.wave!==3||!f.prize||f.hp<=0||f.enemy!==0||f.practice||f.replay37||exhibition56||edenEndingShown130.has(f))return;
 if(showEdenStory130(10,'ending'))edenEndingShown130.add(f);
}
function showEdenStory130(n,mode,onDismiss=null){
 const scene=edenPages130[n];if(!scene||document.getElementById('edenStory130')||!document.createElement)return false;
 const dialog=document.createElement('dialog');if(!dialog?.showModal||!document.body?.appendChild)return false;
 const replay=mode==='replay',label=replay?'지도 돌아가기':mode==='enter'?'전투 시작':'전투 결과 보기';
 dialog.id='edenStory130';dialog.dataset.stage=String(n);dialog.dataset.mode=mode;
 dialog.setAttribute('aria-labelledby','edenStoryTitle130');dialog.setAttribute('aria-describedby','edenStoryBible130 edenStoryGame130');
 const art=n===10&&typeof edenGateArt84==='function'?edenGateArt84('Scene130'):'';
 dialog.innerHTML='<article><div class="edenVignette130" aria-hidden="true">'+art+'</div><header><span>에덴동산 · 1-'+n+(n===10?' · 에필로그':'')+'</span><h2 id="edenStoryTitle130">'+scene.title+'</h2></header><div class="edenPassage130"><h3>본문 요약 · 창세기 '+scene.ref+'</h3><p id="edenStoryBible130">'+scene.bible+'</p></div><div class="edenFable130"><h3>게임 각색</h3><p id="edenStoryGame130">'+scene.game+'</p></div><footer>'+(replay?'':'<button type="button" class="edenSkip130">건너뛰기</button>')+'<button type="button" class="edenContinue130" autofocus>'+label+'</button></footer></article>';
 // All continuation state already belongs to the arena, result, or map underneath.
 // Only dismiss this exact layer; never schedule a delayed navigation or award.
 // For the official 3D entry only, dismissal opens the already-created
 // transient fight. Closing a replay/ending remains presentation-only.
 let dismissed=false;
 const complete=()=>{if(dismissed)return;dismissed=true;dialog.remove();onDismiss?.()};
 const dismiss=()=>{if(dialog.open)dialog.close();complete()};
 dialog.querySelectorAll('button').forEach(b=>b.addEventListener('click',dismiss));
 dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
 dialog.addEventListener('close',complete,{once:true});
 document.body.appendChild(dialog);
 try{dialog.showModal();return true;}catch{dialog.remove();return false;}
}
