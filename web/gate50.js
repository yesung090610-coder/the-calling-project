// Brief passages from the Korean Revised Version (개역한글).
const loadingVerses50=[
 ['시편 119:105','주의 말씀은 내 발에 등이요 내 길에 빛이니이다','psa119105'],
 ['여호수아 1:9','마음을 강하게 하고 담대히 하라 두려워 말며 놀라지 말라','jos001009'],
 ['시편 23:1','여호와는 나의 목자시니 내가 부족함이 없으리로다','psa023001'],
 ['빌립보서 4:13','내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라','php004013'],
 ['시편 121:2','나의 도움이 천지를 지으신 여호와에게서로다','psa121002']
]
let loadingVerseIndex50=Math.floor(Math.random()*loadingVerses50.length)
try{
 const last=sessionStorage.getItem('callingLab.loadingVerse')
 if(last!==null&&loadingVerses50[Number(last)])loadingVerseIndex50=(Number(last)+1)%loadingVerses50.length
}catch{}
function nextLoadingVerse50(){
 const index=loadingVerseIndex50
 loadingVerseIndex50=(index+1)%loadingVerses50.length
 try{sessionStorage.setItem('callingLab.loadingVerse',String(index))}catch{}
 return loadingVerses50[index]
}
function loadingVerseHtml50(){
 const [ref,line,code]=nextLoadingVerse50()
 return `<span>“${line}”</span><cite title="대한성서공회 · 개역한글" data-source="https://www.bskorea.or.kr/bible/korbibReadpage.php?linkBible=BHAN${code}">${ref} · 개역한글</cite>`
}
const introStarted50=typeof performance==='undefined'?0:performance.now()
const introVerse50=document.getElementById('introVerse50')
if(introVerse50)introVerse50.innerHTML=loadingVerseHtml50()
function finishIntro50(){
 const splash=document.getElementById('intro50')
 if(!splash)return
 const elapsed=performance.now()-introStarted50
 setTimeout(()=>{
  splash.classList.add('ready50')
  setTimeout(()=>splash.remove(),360)
 },Math.max(0,1320-elapsed))
}
