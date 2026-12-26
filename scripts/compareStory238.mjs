// Compare identical seeded source-native action traces. The only removed keys
// are newly added read-only presentation metadata and test instrumentation.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const [base,candidate]=process.argv.slice(2)
assert(base&&candidate,'usage: node scripts/compareStory238.mjs baseline.json candidate.json')
const added=new Set(['damaging238','redirect238','stars238','name238','cut238','tempted238','requested238','effective238','phaseChanged238','visualTarget'])
const normalize=x=>Array.isArray(x)?x.map(normalize):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k])=>!added.has(k)).map(([k,v])=>[k,normalize(v)])):x
const a=JSON.parse(readFileSync(base,'utf8')),b=JSON.parse(readFileSync(candidate,'utf8'))
for(const k of ['initial','commits','terminal','wallet','saves'])assert.deepEqual(normalize(a[k]),normalize(b[k]),'original canonical '+k)
console.log('PASS '+b.commits.length+' actual native canonical action records; only new presentation metadata excluded')
