// The same actual map entry/boot/canonical authority used in the native
// renderer tests. All wallet and persistence fixtures are in memory.
import assert from 'node:assert/strict'
import {officialFixture234 as make} from './officialFixture234.mjs'
const core=process.env.MOBILE_SOURCE229||'.',party=[26,4,13,5,28]
const init=g=>{const a=g.send('init');assert(a.ok);assert(g.send('shown').ok);return a.state}
const cast=(g,s,k=0)=>{const target=s.foes.find(f=>f.id===s.aim&&f.canAim)??s.foes.find(f=>f.canAim);return g.send('cast',{actor:s.actor,kind:k,target:target.id,...(s.actor===28&&k===1?{ward:s.units.find(u=>u.hp>0).id}:{})})}
function win(g){let s=init(g),count=0,waves=new Set();for(;s.status==='ready'&&count++<180;){waves.add(s.wave);const unit=s.units.find(a=>a.id===s.actor),kind=Math.max(0,unit.skills.findIndex((v,i)=>i>0&&v.enabled)),r=cast(g,s,kind);assert(r.ok);s=r.state}
 assert.equal(s.status,'won');assert.deepEqual([...waves],[1,2,3]);return s}
let g=make(core,1,party,{level:50}),firstWallet=g.wallet()
for(let n=1;n<=10;n++){
 const s=win(g);assert.equal(s.stage,n);assert.equal(g.ctxWrites.length,n);assert.equal(s.earned,7);if(n<10){assert.equal(g.inspect().cleared,n);assert.equal(s.next,n+1);assert(g.send('next').ok);g=g.reopen()}else{assert.equal(g.inspect().chapter,1);assert.equal(g.inspect().cleared,9);assert.equal(s.next,null)}
}
assert.deepEqual(g.wallet().map((x,i)=>x-firstWallet[i]),[25,50,20]);const durable=JSON.parse(g.checkpoint());assert(!durable.journey.fight)
const before=g.wallet(),writes=g.ctxWrites.length;g.pagehide();assert.equal(g.inspect().stage,null);assert.equal(g.ctxWrites.length,writes);assert.deepEqual(g.wallet(),before)
console.log('PASS single continuous canonical 1-1 through 1-10, 30 real waves, all stars, +25G/+50XP/+20words exactly once')
const low=JSON.parse(JSON.stringify(durable));low.progress.stageStars112['0:1']=1
const rematch=make(core,1,party,{saved:JSON.stringify(low)}),w0=rematch.wallet(),s0=win(rematch);assert.equal(s0.earned,7);assert.equal(rematch.inspect().stars,7);assert.deepEqual(rematch.wallet(),w0);console.log('PASS best-star replay improves actual record, no additional clear reward')
for(const action of ['restart','fallback','pagehide','lock']){
 const run=make(core,1,party,{level:10}),s=init(run),w=run.wallet()
 assert.equal(run.raw.send(2,'cast',{actor:s.actor,kind:0,target:s.aim}).ok,false) // duplicate sequence
 assert.equal(run.raw.send(100,'cast',{actor:s.actor,kind:0,target:s.aim}).ok,false) // out of order
 assert.equal(run.send('cast',{actor:31,kind:0,target:1}).ok,false)
 assert.equal(run.send('cast',{actor:s.actor,kind:3,target:s.aim}).ok,false) // no charge
 assert.equal(run.send('next').ok,false);assert.equal(run.inspect().turn,0)
 const next=cast(run,s);assert(next.ok);assert.equal(run.inspect().turn,1);assert.equal(run.ctxWrites.length,0)
 if(action==='restart'){assert(run.send('prefs',{auto:true,speed:2}).ok);assert(run.send('restart').ok);const x=run.reopen(),v=init(x);assert.equal(x.wire.prefs.auto,true);assert.equal(x.wire.prefs.speed,2);assert.equal(v.turn,0);assert.equal(v.wave,1);assert.equal(run.send('cast',{actor:s.actor,kind:0,target:s.aim}).ok,false)}
 if(action==='fallback'){assert(run.send('fallback').ok);assert.equal(run.inspect().official,false);assert.equal(run.inspect().turn,0);assert.equal(run.inspect().stage,1);assert.equal(run.inspect().wave,1)}
 if(action==='pagehide'){run.pagehide();assert.equal(run.inspect().stage,null);assert.equal(run.send('cast',{actor:s.actor,kind:0,target:s.aim}).ok,false)}
 if(action==='lock'){run.lock();assert.equal(run.send('cast',{actor:next.state.actor,kind:0,target:next.state.aim}).ok,false);assert(run.wire.discard());assert.equal(run.inspect().stage,null)}
 assert.deepEqual(run.wallet(),w);assert.equal(run.ctxWrites.length,0);console.log('PASS',action,': no fake/duplicate/stale command, no premature payment, correct cleanup')
}
const unsupported=make(core,1,[0,13],{expect2D:true});assert.equal(unsupported.inspect().official,false);assert.equal(unsupported.inspect().stage,1);assert.equal(unsupported.inspect().turn,0);console.log('PASS unsupported mixed party goes actual original 2D, no substitution')
