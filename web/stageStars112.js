// Regional stage records. Store the best single run, not stars stitched together
// across attempts. Old chapter archives keep their existing cumulative semantics.
const stageKey112=(i,n)=>i+':'+n;
const realStory112=f=>f?.mode==='story'&&!f.practice&&!exhibition56&&Number.isInteger(f.chapter)&&f.chapter>=0&&f.chapter<chapters.length;
const storySlot112=f=>f.chapter===0?edenStageNumber106(f):(f.regionStage110??10);
function bestStage112(i,n,p=progression()){
 const saved=p.stageStars112?.[stageKey112(i,n)];
 if([1,3,5,7].includes(saved))return saved;
 if(n===10)return i<p.chapter?(p.chapterStars37?.[i]||0)|1:0;
 // Past chapters may have been cleared before these stages existed. An open
 // route is not evidence of earning stars; only a recorded clear is.
 const actual=i===0?p.edenCleared106:p.regionClears110?.[i];
 return Number.isInteger(actual)&&n<=actual?1:0;
}
function stageTurns112(i,n,f=null){
 if(n===10)return turnGoal37(i,f);
 // Eden uses six enemies per wave at Lv.1–15; other regions select their
 // own ranks of vanguard/guard kits. No difficulty or damage changes here.
 return i===0?[19,19,20,20,21,21,22,22,23][n-1]:
 Math.max(10,chapterTurns37[i]+3+Math.floor(i/3)+(n<=3?0:n<=6?2:3));
}
function stageEarn112(f){
 if(!realStory112(f)||f.enemy!==0||f.hp<=0)return;
 const i=f.chapter,n=storySlot112(f),p=progression(),prior=bestStage112(i,n,p),ids=Object.keys(f.field?.hp||{});
 const alive=ids.length>0&&ids.every(id=>f.field.hp[id]>0);
 const earned=1+(alive?2:0)+(Number.isInteger(f.turn)&&f.turn>0&&f.turn<=stageTurns112(i,n,f)?4:0);
 // Freeze old chapter records before the chapter reward writes its union.
 (p.stageStars112??={})[stageKey112(i,n)]=countStars37(earned)>countStars37(prior)?earned:prior||earned;
 f.stageRun112=earned;
}
const conditionLabels112=(i,n,f=null)=>['스테이지 승리','출전 동료 전원 생존',stageTurns112(i,n,f)+'턴 이내 승리'];
function stageBadge112(mask){
 const k=countStars37(mask);
 return '<span class="stageBadge112" role="img" aria-label="별 '+k+'개 / 3개"><span class="stageGlyph112">'+'★'.repeat(k)+'☆'.repeat(3-k)+'</span> <span>'+k+'/3</span></span>';
}
function stagePrep112(i,n,p,f){
 const best=bestStage112(i,n,p),same=realStory112(f)&&f.chapter===i&&storySlot112(f)===n?f:null,labels=conditionLabels112(i,n,same);
 return '<div class="stagePrep112"><div><strong>별 도전</strong> '+stageBadge112(best)+'</div><ul>'+labels.map((t,k)=>'<li><span aria-hidden="true">'+(best&(1<<k)?'★':'☆')+'</span> '+t+'</li>').join('')+'</ul>'+stagePower112(i,n)+'</div>';
}
function stagePower112(i,n){
 const count=Math.max(1,size30()),cur=journey().party.length?power27():0,final=recommended41('story',i,count);
 // Use the existing deck-score scale; adjust by this route's actual enemy HP
 // burden relative to this region's finale (same party/tier, same arena).
 function burden(s){let hp=0;for(const w of [1,2,3]){
  const a=i===0?edenLine108(s,w,count,edenTier85(),edenTempoStage111(s)):lineSpec44('story',i,s===10?w:regionKit110(s,w),count);
  const stub={mode:'story',chapter:i,front44:{wave:w},army:a,...(i===0?{eden82:4,edenTier85:edenTier85(),edenStage106:s,edenSix108:true,edenWaves107:1}:{})};
  hp+=a.max-Number(i===0&&(w<3||s<10))+Array.from({length:a.count},(_,k)=>guardMax36(stub,k+1)).reduce((x,y)=>x+y,0);
 }return hp;}
 const rec=n===10?final:Math.max(5,Math.round(final*(.38+.62*burden(n)/Math.max(1,burden(10)))/5)*5);
 return '<small>권장 전투력 '+tone260('action',powerNumber41(rec))+' · 내 전투력 '+(cur?tone260(cur>=rec?'positive':'negative',powerNumber41(cur)):tone260('negative','미편성',true))+' · 참고치</small>';
}
function stageOutcome112(f){
 if(!realStory112(f))return '';
 const i=f.chapter,n=storySlot112(f),best=bestStage112(i,n),earned=f.enemy===0?(f.stageRun112??(n===10?f.runStars37:null)):0;
 const missed=earned==null?[]:conditionLabels112(i,n,f).filter((_,k)=>!(earned&(1<<k)));
 return '<div class="stageResult112"><div><strong>이번 전투</strong> '+(earned==null?'이전 기록 없음':stageBadge112(earned))+' <span>최고 '+countStars37(best)+'/3</span></div><small>'+(earned==null?'기존 저장 기록은 그대로 보존했어.':missed.length?tone260('negative','미달성: '+missed.join(' · '),true):tone260('positive','세 조건을 모두 달성했어.',true))+'</small></div>';
}
