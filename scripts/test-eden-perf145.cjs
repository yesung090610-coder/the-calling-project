// Test real production loop code, isolating only the environment and GL calls.
const {strict:a}=require('node:assert'),fs=require('node:fs'),vm=require('node:vm')
const code=fs.readFileSync('web/world59.js','utf8')
let draw=0,uploads=0,attach=0,viewport=[],scene='eden',lookups=0,callback
const gl=new Proxy({
 getProgramParameter:()=>true,
 drawArrays(){draw++},
 viewport(...v){viewport.push(v)},
 texImage2D(){uploads++}
},{get:(o,k)=>o[k]||(()=>{})})
const canvas={style:{},getContext:()=>gl}
const plate={
 closest:q=>q==='.stage56'?{dataset:{place:'valley'}}:null,
 append(c){attach++;c.parentNode=this}
}
plate.parentElement={querySelector(q){a.equal(q,'.garden122');return scene==='eden'?{}:null}}
const document={hidden:false,
 createElement(type){a.equal(type,'canvas');return canvas},
 querySelector(q){lookups++;a.match(q,/\.stagePlate52/);return scene==='none'?null:plate}
}
const context=vm.createContext({document,
 theatres56:[['valley','Elah','valley55.webp']],Image:class {naturalWidth=1672; naturalHeight=941},
 matchMedia:()=>({matches:false}),waves80:new Map,performance:{now:()=>1000},
 setInterval(cb,ms){a.equal(ms,50);callback=cb}
})
vm.runInContext(code.slice(code.indexOf('function battlefield59()')),context)
context.battlefield59()
for(let i=0;i<20;i++)callback()
a.deepEqual([lookups,draw,uploads,attach],[20,0,0,0],'No render or texture upload throughout Eden.')
scene='valley';callback();a.deepEqual([draw,uploads,attach],[1,1,1]);a.deepEqual(viewport,[[0,0,1672,941]])
document.hidden=true;callback();document.hidden=false;a.equal(draw,1)
scene='eden';callback();a.equal(draw,1,'Leaving the visible stage cannot leak a hidden draw.')
scene='none';callback();a.equal(draw,1)
scene='valley';callback();a.equal(draw,2,'Visible non-Eden terrain resumes as usual.')
const css=fs.readFileSync('web/garden122.css','utf8')
a.match(css,/\.motes122 i\{animation:drift122[^}]+\}/)
a.match(css,/\.plant122 \.grow122\{animation:breathe122[^}]+\}/)
const pause=css.match(/@media \(max-width:620px\), \(max-height:500px\) and \(pointer:coarse\)\{[^}]+\{\s*animation-play-state:paused\s*\}\s*\}/)?.[0]
a.ok(pause);a.match(pause,/\.arena\[aria-busy="true"\] \.duel:has\(>\.garden122\)/)
a.match(pause,/:is\(\.garden122 \.motes122 i,\.plant122 \.grow122\)/)
a.doesNotMatch(pause,/\.pulse122|\.sea66|edenSkill|animation:none|!important/)
a.equal(css.match(/animation-play-state:paused/g)?.length,1)
const html=fs.readFileSync('web/index.html','utf8')
a.match(html,/world59\.js\?v=145/);a.match(html,/garden122\.css\?v=148/)
console.log('PASS: hidden Eden GL skips upload and draw; unchanged visible terrain resumes. Mobile pause is scoped to two ambient animations and busy turns.')
