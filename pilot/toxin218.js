import * as T from 'three'
// Encounter-only status. Share one very small point field across the party.
export function createEnemyToxin218(scene,allies,rules,{signal,compact=false}){
 const max=allies.length*(compact?3:5),geo=new T.BufferGeometry(),position=new T.BufferAttribute(new Float32Array(max*3),3).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',position);geo.setDrawRange(0,0)
 const material=new T.PointsMaterial({size:.065,color:0xaee772,transparent:true,opacity:.63,depthWrite:false})
 const view=new T.Points(geo,material);view.name='enemy-toxin218';view.visible=false;view.frustumCulled=false;scene.add(view)
 function clearOne(unit){unit.toxin218=0;unit.toxinTick218=0}
 function clear(){for(const a of allies)clearOne(a);view.visible=false;geo.setDrawRange(0,0)}
 function apply(unit,round){
  if(!unit.hp||unit.toxin218)return false
  unit.toxin218=rules.turns;unit.toxinTick218=round+1
  signal('enemyToxin218',{unit,turns:unit.toxin218});return true
 }
 function tick(round,damage){
  for(const unit of allies){
   if(!unit.hp){clearOne(unit);continue}
   if(!unit.toxin218||unit.toxinTick218>round)continue
   unit.toxinTick218=round+1;unit.toxin218--
   damage(unit,rules.damage,'enemy-toxin218',true)
  }
 }
 function frame(time){
  let n=0;const per=compact?3:5
  for(const [j,a] of allies.entries()){
   if(!a.hp||!a.toxin218)continue
   const p=a.root.position
   for(let i=0;i<per;i++){
    const phase=time*.73+i*2.4+j*.55,age=(time*.43+i*.337)%1,r=.31+.22*age
    position.setXYZ(n++,p.x+r*Math.cos(phase),p.y+.16+.36*age,p.z+r*Math.sin(phase))
   }
  }
  geo.setDrawRange(0,n);view.visible=n>0;if(n)position.needsUpdate=true
 }
 function dispose(){clear();view.removeFromParent();geo.dispose();material.dispose()}
 return {apply,clear,clearOne,tick,frame,dispose}
}
