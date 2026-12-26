#!/usr/bin/env python3
"""Compare isolated actual GLB posed-triangle path checks, not physical FPS."""
import json, sys, pathlib, math, collections
from functools import reduce
root=pathlib.Path(__file__).resolve().parent
a,b=sys.argv[1:3]
modes=['normal','vine','boss']
tot={k:collections.Counter() for k in [a,b]}
cat={k:collections.Counter() for k in [a,b]}
new=collections.defaultdict(list);worse=collections.defaultdict(list);contact=[];allpaths={}
key=lambda p:(p['stage'],p['wave'],p['actor'],p['actorSlot'],p['target'])
for mode in modes:
 runs=[json.load(open(root/f'{label}-{mode}-legal.json')) for label in (a,b)]
 for label,r in zip((a,b),runs):
  print(label,mode,r['summary'])
  c=tot[label]
  for k,v in r['summary'].items():
   if k.startswith('max'):c[k]=max(c.get(k,0),v)
   elif k.startswith('min'):c[k]=min(c.get(k,math.inf),v)
   else:c[k]+=v
  for p in r['paths']:
   for k,v in p['collisions'].items():
    typ=k.split(':')[0];actor=p['actorId']
    if typ.endswith('/foe') and int(k.split(':')[1])==p['target']:continue
    cat[label][actor,typ]+=v['frames']
   allpaths[label,key(p)]=p
 old={key(p):p for p in runs[0]['paths']};nxt={key(p):p for p in runs[1]['paths']}
 assert old.keys()==nxt.keys()
 for k,x in old.items():
  y=nxt[k]
  for field in ('bodyFriendFrames','weaponFriendFrames','wrongFoeFrames'):
   if y[field]>x[field]:worse[field].append((k,x[field],y[field]))
   if y[field] and not x[field]:new[field].append((k,y[field]))
  ac,bc=x['contact'],y['contact']
  keys=('t','dur','target','weaponTarget','bodyTarget','pose','enemyHp')
  for f in keys:
   if ac[f]!=bc[f]:contact.append((k,f))
  dc=math.dist(ac['root'],bc['root']);dg=abs(ac['pointGap']['gap']-bc['pointGap']['gap'])
  dr=abs((ac['markerGap'] or 0)-(bc['markerGap'] or 0))
  if max(dc,dg,dr)>1e-8:contact.append((k,'targetRoot/pointGap/markerGap',dc,dg,dr))
print('\nTOTAL',json.dumps(tot,indent=2))
for label in (a,b): print(label,'ACTOR/CATEGORY PAIRS',dict(sorted(cat[label].items())))
print('NEW PATHS',dict(new)); print('WORSENED EXISTING/NEW',dict(worse))
print('CONTACT DIFFERENCES',contact)
assert not contact,'Original selected target/contact pose/timing/damage regressed'
