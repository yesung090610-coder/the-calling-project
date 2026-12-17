import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const assets=Object.fromEntries(readdirSync('web').filter(k=>/\.(css|js|html)$/.test(k)).map(k=>['/'+k,readFileSync('web/'+k,'utf8')]))
for(const name of ['jerusalem.webp','jericho.webp'])assets['/'+name]=readFileSync('web/'+name).toString('base64')
writeFileSync('dist/server/index.js','const assets='+JSON.stringify(assets)+';\n'+readFileSync('worker/index.js','utf8'))
