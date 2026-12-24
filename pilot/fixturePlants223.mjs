import {readFile} from 'node:fs/promises'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {loadPlantPack223} from './plantRig223.js'
// No renderer or fake geometry: GLTFLoader parses the embedded, original PBR.
// This numerical suite does not claim a visual GPU texture decode.
globalThis.self=globalThis;globalThis.createImageBitmap??=async blob=>{if(!blob.size)throw Error('empty image');return {width:1,height:1,close(){}}}
export async function parsePlant223(file){const b=await readFile('web/'+file);return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')}
export async function attach223(foes){const {pack,why}=await loadPlantPack223({loadAsync:parsePlant223});if(!pack)throw Error('v223 real assets: '+why);for(const f of foes)if(!f.setPlantPack223(pack))throw Error('not roster');return pack}
