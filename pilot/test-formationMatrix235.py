"""Actual Story/renderer regression, synthetic local accounts only.
All 120 full permutations each on 1-1 and 1-10; speed alternates so every
permutation is examined once at 1x, once at 2x, with mobile/PC viewport cycling.
All nonempty partial subsets, including slot gaps, also receive a full battle.
The existing native playback remains internally fixed step 1/60; this suite
checks every render submission at 15 wall frames/s, plus exact contact frames.
"""
import concurrent.futures as cf, itertools as it, json, os, subprocess, sys
ids=(13,26,5,4,28)
sizes=(320,390,667,1146,1291)
perms=list(it.permutations(ids))
tasks=[]
for stage in (1,10):
 for j,p in enumerate(perms):
  speed=1+(j+(stage==10))%2
  tasks.append((sizes[(j+(stage==10)*2)%len(sizes)],speed,stage,p))
for n in range(1,5):
 for j,sub in enumerate(it.combinations(ids,n)):
  line=[None]*5
  for k,unit in enumerate(sub[::-1]):line[(j+k*2)%5]=unit
  for stage in (1,10):tasks.append((sizes[(j+n)%len(sizes)],1+(j+stage)%2,stage,line))
def run(t):
 w,s,n,line=t
 env=os.environ|{'FORMATION_QA235':'fast','LINE235':json.dumps(line)}
 r=subprocess.run(['node','pilot/test-officialBattleMatrix234.mjs',str(w),str(s),str(n),'auto'],env=env,text=True,capture_output=True)
 if r.returncode: raise RuntimeError(f'{t}: {r.stderr[-2500:]}')
 return json.loads(r.stdout.strip().splitlines()[-1])
if __name__=='__main__':
 shard=int(os.environ.get('QA_SHARD235',0));shards=int(os.environ.get('QA_SHARDS235',1));chosen=tasks[shard::shards]
 out=[]
 resume=os.environ.get('QA_RESUME235')
 if resume:
  for line in open(resume):
   if not line.startswith('{'):continue
   r=json.loads(line);out.append(r)
  done={(r['width'],r['speed'],r['stage'],tuple(r['line'])) for r in out}
  chosen=[t for t in chosen if (t[0],t[1],t[2],tuple(t[3])) not in done]
 errors=[]
 with cf.ThreadPoolExecutor(max_workers=int(os.environ.get('QA_WORKERS235',4))) as p:
  fs=[p.submit(run,t) for t in chosen]
  for f in cf.as_completed(fs):
   try:r=f.result();out.append(r)
   except Exception as e:errors.append(str(e));print('FAIL',str(e),flush=True);continue
   print(json.dumps(r,separators=(',',':')),flush=True)
 assert not errors,errors
 print('PASS',len(out),'actual Story battle permutations/subsets,',sum(r['turns'] for r in out),'actions,',sum(r['renders'] for r in out),'renderer submissions,',sum(r['homeChecks'] for r in out),'home assertions, min stationary root clearance',min(r['minClearance'] for r in out if r['minClearance'] is not None),flush=True)
