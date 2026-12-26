// Browser QA ONLY: read-only handle for pausing the actual game at a witnessed frame.
// No cheats, HP, gauge, cast or save changes. Never imported by a release entry.
import fs from 'node:fs';import path from 'node:path';import esbuild from 'esbuild';
const src=fs.readFileSync('pilot/eden.js','utf8'),mark='  if(retired239)game239?.dispose()';
if(src.split(mark).length!==2||!process.argv[2])throw Error('Missing source marker/output');
await esbuild.build({stdin:{contents:src.replace(mark,'  globalThis.__localCaptureSolomon249=game239;\n'+mark),resolveDir:path.resolve('pilot'),sourcefile:'eden.js'},bundle:true,format:'esm',minify:true,outfile:path.resolve(process.argv[2],'eden184.js')})
