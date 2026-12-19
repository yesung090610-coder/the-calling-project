import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const assets=Object.fromEntries(readdirSync('web').filter(k=>/\.(css|js|html)$/.test(k)).map(k=>['/'+k,readFileSync('web/'+k,'utf8')]))
for(const name of ['temple74.webp','throne74.webp','pathsA70.webp','pathsB70.webp','legendsA69.webp','legendsB69.webp','king68.webp','beasts67.webp','exodus66.webp','moon56.webp','rampart56.webp','sea56.webp','abilities56.webp','valley55.webp','jerusalem.webp','jericho.webp','lands.webp','roads.webp','faces.webp','heroesA.webp','heroesB.webp','rooms.webp','comic-david52.webp','comic-goliath52.webp'])assets['/'+name]=readFileSync('web/'+name).toString('base64')
writeFileSync('dist/server/index.js','const assets='+JSON.stringify(assets)+';\n'+readFileSync('worker/index.js','utf8'))
