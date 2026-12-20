const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const markup=()=>ctx.lobbyTerrace129()
const state={party:[]},ctx=vm.createContext({
 tokens:[],s:{role:'순례자'},journey:()=>state,
 allies:Array.from({length:32},(_,i)=>['동료'+i,'','','','','','#c78946']),
 esc:x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
})
const text=fs.readFileSync('web/portraits.js','utf8');vm.runInContext(text,ctx)
ctx.figure=i=>`<svg id="source-${i}"><path d="M3 4L6 3"/></svg>`
ctx.avatar=()=>'<svg id="unchanged-player"><path d="M7 8L6 3"/></svg>'
assert(markup().includes('lobbyEntry129'))
assert(!markup().includes('lobbyEntry129'))
for(const ids of [[],[16],[5,13],[26,7,12],[5,13,1,3],[5,13,3,16,26]]){
 state.party=ids
 const html=markup()
 assert.deepEqual(state.party,ids)
 assert.equal([...html.matchAll(/<button/g)].length,ids.length+1)
 assert.equal([...html.matchAll(/type="button"/g)].length,ids.length+1)
 for(const k of ids){
  assert(html.includes(ctx.figure(k)));assert(html.includes(`onclick="greet27(${k},this)"`))
 }
 assert(html.includes(ctx.avatar()))
 assert(html.includes('onclick="openPage(7)"'))
 assert(html.includes('aria-label="예루살렘 동료 편성"'))
 assert.equal([...html.matchAll(/<i class="lobbyFigure129" aria-hidden="true">/g)].length,ids.length+1)
 assert(!markup().includes('lobbyEntry129'))
}
const saved=JSON.stringify(state),change=[...state.party].reverse()
state.party=change
assert(markup().includes('lobbyEntry129'));assert(!markup().includes('lobbyEntry129'))
assert.equal(JSON.stringify(state),JSON.stringify({party:change}))
ctx.s.role='<빛 "말씀"> &'
const malicious=markup()
assert(!malicious.includes('<빛 "말씀">'));assert(malicious.includes('&lt;빛 &quot;말씀&quot;> &amp;'))
assert.notEqual(JSON.stringify(state),saved)
const simple=ctx.lobbyGroup()
assert(simple.includes('heroLine"')&&!simple.includes('lobbyGround129')&&simple.includes('openPage(12)'))
const css=fs.readFileSync('web/lobbyStage129.css','utf8'),index=fs.readFileSync('web/index.html','utf8')
assert(index.indexOf('lobbyStage129.css')>0&&index.indexOf('lobbyStage129.css')<index.indexOf('app.js?v='))
assert(/@media\(prefers-reduced-motion:no-preference\)\s*{[\s\S]*?animation:lobbyEntrance129/.test(css))
assert(/@media\(prefers-reduced-motion:reduce\)\s*{[\s\S]*?animation:none;transition:none/.test(css))
assert(css.includes('pointer-events:none'))
console.log('PASS Jerusalem 0–5 party sizes, unchanged artwork/controls, no saved viewport flags, same-party motion guard and reduced-motion CSS')
