"""Materialize an isolated, local-only browser QA copy of actual production
entry, complete main styles, original Eden 3D HTML/bundle and canonical stage
logic. Suppress account boot, all durable saves and music. No user data.
"""
from pathlib import Path
import re, shutil, sys
src=Path(__file__).resolve().parent.parent/'web';out=Path(sys.argv[1]).resolve();out.mkdir(parents=True,exist_ok=True)
for f in src.iterdir():
    if f.is_file() and f.suffix.lower() not in {'.mp3','.wav','.ogg','.m4a'}:
        if f.name not in ['app.js','index.html']:
            shutil.copy2(f,out/f.name)
app=(src/'app.js').read_text()
tail='\nbootGame()\nsetInterval(()=>{if(s.start&&date&&date!==simDay())go(tab)},30000)'
assert app.rstrip().endswith(tail)
(out/'app.js').write_text(app.rstrip()[:-len(tail)]+'\n')
index=(src/'index.html').read_text()
index=index.replace('<title>THE CALLING · 개발자 테스트룸</title>','<title>THE CALLING · isolated official Story QA</title>')
assert '</html>' in index
index=index.replace('</html>','<script src="qa-init234.js"></script></html>')
(out/'index.html').write_text(index)
(out/'qa-init234.js').write_text("""// In-memory synthetic session, never calls account boot or durable save.
s={start:true,free:true,xp:0,g:0,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};
const qaWrites234=[];
save=()=>qaWrites234.push(JSON.stringify(progressOnly126(s)));dirtyCloud=()=>{};syncNow=()=>{};pullCloud=()=>{};lobbyMusicContext100=()=>{};sound22=()=>{};chapterIntro=()=>{};lockedTab=false;checkedAccount=false;readyCloud=false;
const jQA234=journey(),pQA234=progression();jQA234.line=[26,4,13,5,28];jQA234.met=jQA234.party=jQA234.line.slice();pQA234.edenCleared106=9;for(const i of jQA234.party)ledger25().levels[i]=12;
document.getElementById('intro50')?.remove();go(10);openEdenStages106();selectEdenNode107(1,false);
window.qaSnapshot234=()=>({writes:qaWrites234.length,turn:journey().fight?.turn??null,official:!!journey().fight?.cinOfficial234,stage:journey().fight?.edenStage106??null,wallet:[s.g,s.xp,ledger25().words]});
""")
print('Isolated actual-source UI fixture:',out)
