const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const uploads=[],draws=[],tiles=[];
const fakeNode=name=>({name,tag:name,attr:{},children:[],classList:{add(){}},dataset:{},style:{},
 setAttribute(k,v){this.attr[k]=String(v)},removeAttribute(k){delete this.attr[k]},remove(){},
 append(...c){this.children.push(...c)},querySelector(sel){return this.children.find(c=>c.attr.class===sel.substring(1))||
 this.children.map(c=>c.querySelector?.(sel)).find(Boolean)}});
const c=vm.createContext({Image:class{set src(v){uploads.push(v);this.onload()}},Path2D:class{constructor(path){assert(path.startsWith('M'))}},
 document:{createElementNS:(_,n)=>fakeNode(n),createElement(type){assert.equal(type,'canvas');
 const t={getContext(){return{translate(){},clip(){},drawImage(src,x,y,w,h,x2,y2,w2,h2){assert.deepEqual([x,y,w,h],[x2,y2,w2,h2]);
 assert.equal(t.width,w);assert.equal(t.height,h);assert(w<512&&h<384);draws.push([x,y,w,h]);}}},toDataURL(){return 'data:image/png,test-'+t.width+'-'+t.height}};
 tiles.push(t);return t}}});
for(const k of ['garden122','edenCine99'])vm.runInContext(fs.readFileSync('web/'+k+'.js','utf8'),c);
const nested=n=>[n,...n.children.flatMap(nested)];
for(const kind of ['bite','coil'])assert(!nested(c.strikePart127(fakeNode,kind,false)).some(n=>n.tag==='image'),'loading can use vector joint only');
c.prepareSerpent127();c.prepareSerpent127();assert.deepEqual(uploads,['/garden122-17.webp','/garden122-18.webp']);assert.equal(draws.length,6);
for(const dark of [false,true])for(const kind of ['bite','coil']){
 const part=c.strikePart127(fakeNode,kind,dark),images=nested(part).filter(n=>n.tag==='image');assert.equal(images.length,kind==='bite'?2:1);
 assert(images.every(n=>n.attr.href.startsWith('data:image/png,test-')&&+n.attr.width<=448&&+n.attr.height<=278));
 assert(nested(part).every(n=>!n.attr['clip-path']&&!n.attr.mask));
 const stage=fakeNode('svg');stage.getBoundingClientRect=()=>({left:0,top:0,width:390,height:220});stage.classList.contains=()=>dark;
 const rig=fakeNode('svg');rig.classList.contains=()=>true;rig.getBoundingClientRect=()=>({left:296,top:66,width:81,height:81});
 rig.querySelector=()=>({cloneNode(){throw Error('full boss cloned')}});
 const fx=c.edenCineBody99(stage,{},rig,[68,130],kind);fx.show(1,0);const wrap=stage.children[0];
 assert.equal(wrap.style.visibility,'visible');assert.equal(rig.dataset.extension99,kind);
 if(kind==='bite'){const pivot=wrap.children.at(-1);assert(pivot.attr.transform.startsWith('translate(68 130)'));
 assert.equal(pivot.children[0].attr.transform,'translate(-337 -344)')}
 fx.close();assert.equal(uploads.length,2);
}
console.log('PASS both phases: bounded cached joint textures without cross-SVG masks or full-boss fallback, fangs aligned to contact, planted body.');
