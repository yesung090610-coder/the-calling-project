import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
export async function load(file){
 const override={davidRig212:process.env.DAVID_TEST_RIG,joshuaRig213:process.env.JOSHUA_TEST_RIG,aaronRig214:process.env.AARON_TEST_RIG}[file.replace(/\.glb$/,'')],f=fs.readFileSync(override||'web/'+file),n=f.readUInt32LE(12),j=JSON.parse(f.subarray(20,20+n))
 for(const m of j.materials??[]){for(const k of Object.keys(m))if(/texture/i.test(k)||k==='extensions')delete m[k];for(const k of Object.keys(m.pbrMetallicRoughness||{}))if(/texture/i.test(k))delete m.pbrMetallicRoughness[k]}
 delete j.images;delete j.textures;const str=Buffer.from(JSON.stringify(j)),data=Buffer.concat([str,Buffer.alloc((4-str.length%4)%4,32)]),h=Buffer.from(f.subarray(0,20));h.writeUInt32LE(f.length-n+data.length,8);h.writeUInt32LE(data.length,12);const b=Buffer.concat([h,data,f.subarray(20+n)])
 return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
}
