"""Prepare the existing actual UI fixture with only synthetic lobby data."""
from pathlib import Path
import subprocess, sys
base=Path(__file__).resolve().parent
out=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/lobby3d254-qa').resolve()
subprocess.run([sys.executable,str(base/'make-official-browser234.py'),str(out)],check=True)
p=out/'qa-init234.js'
s=p.read_text().split("const jQA234=journey()")[0]
s+="""const jQA234=journey(),pQA234=progression();
window.qaSetLobby=(party)=>{jQA234.line=[...party,...Array(5-party.length).fill(null)];jQA234.met=jQA234.party=party.slice();for(const i of party)ledger25().levels[i]=12;go(9)}
document.getElementById('intro50')?.remove();window.qaSetLobby([18,14,28]);
window.qaSnapshotLobby=()=>({writes:qaWrites234.length,party:journey().party.slice(),line:journey().line.slice(),wallet:[s.g,s.xp,ledger25().words]});
"""
p.write_text(s)
