import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const assets=Object.fromEntries(readdirSync('web').filter(k=>/\.(css|js|html|svg)$/.test(k)).map(k=>['/'+k,readFileSync('web/'+k,'utf8')]))
for(const name of ["bud124.webp","open124.webp","thistle-venom127.png"])assets["/"+name]=readFileSync("web/"+name).toString("base64")
for(let i=1;i<=18;i++){const name='garden122-'+i+'.webp';assets['/'+name]=readFileSync('web/'+name).toString('base64')}
for(const name of ['grace-in-the-ruins100.mp3','where-the-giants-fall101.mp3','the-calling-theme102.mp3','the-valley-and-the-way104.mp3','eden-serpent92.webp','icons75.webp','temple74.webp','throne74.webp','pathsA70.webp','pathsB70.webp','legendsA69.webp','legendsB69.webp','king68.webp','beasts67.webp','exodus66.webp','moon56.webp','rampart56.webp','sea56.webp','abilities56.webp','valley55.webp','jerusalem.webp','jericho.webp','lands.webp','roads.webp','faces.webp','heroesA.webp','heroesB.webp','rooms.webp','comic-david52.webp','comic-goliath52.webp'])assets['/'+name]=readFileSync('web/'+name).toString('base64')
writeFileSync('dist/server/index.js','const assets='+JSON.stringify(assets)+';\n'+readFileSync('worker/index.js','utf8'))
