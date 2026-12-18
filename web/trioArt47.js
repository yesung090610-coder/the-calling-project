// Hand drawn SVGs keep focal areas readable at battle scale. They share no bitmap frames.
function heroArt47(i,mini,awake){
 const david=i===5,token=(david?'brook':'court')+(awake?'Gold':'Base'),f=token+'F',m=token+'M',s=token+'S'
 let palette=david?(awake?['#f7d46f','#b66737','#391e33']:['#dca870','#a4502f','#472938']):(awake?['#f2cce8','#824787','#291a41']:['#c39ac8','#61366b','#221c37'])
 const [bright,mid,shadow]=palette
 const defs=`<defs><linearGradient id="${f}" x2="1" y2="1"><stop stop-color="${bright}"/><stop offset=".40" stop-color="${mid}"/><stop offset="1" stop-color="${shadow}"/></linearGradient>
 <linearGradient id="${m}" x2=".7" y2="1"><stop stop-color="#fff0bb"/><stop offset=".32" stop-color="#d59b64"/><stop offset=".65" stop-color="#84504e"/><stop offset="1" stop-color="#dca47a"/></linearGradient>
 <linearGradient id="${s}" x2=".7" y2="1"><stop stop-color="#f6ba84"/><stop offset=".57" stop-color="#b87755"/><stop offset="1" stop-color="#764750"/></linearGradient></defs>`
 const path=(d,fill,stroke='#211820',sw=.9)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`
 const tail=david?
  path('M35 31Q25 35 18 45L10 71 6 80q12-2 24-9l14 6 8-43Z',`url(#${f})`)+path('M34 37L21 63 13 73 32 65 40 65Z','none','#e7b075',1.3)+
  Array.from({length:7},(_,n)=>path('M'+(19+n*2.4)+' '+(62-n*.45)+'l-3 3 3 .5 3-2Z',n%2?'#a44730':'#e5ad6d','none')).join(''):
  path('M32 32l-7 5C19 56 18 71 8 93l23 3 10-7 19 7 24-2c-7-13-19-27-20-55L55 29Z',`url(#${f})`)+path('M27 47C27 68 18 86 13 92M64 47q1 22 16 45M35 65l-9 26M62 66l6 25','none','#bd8ca8',1.0)+
  Array.from({length:15},(_,n)=>path('M'+(12+n*4.6)+' '+(91-(n%6===5?3:0))+'l2-3 2 3-2 2Z','#f8d295','#be8a68',.35)).join('')
 const feet=david?path('M33 58l10 4-5 20-9 11-12 2 1-5 10-6Zm14 3 12-1 3 19 12 10-3 5-15-4-6-9Z','#6c514c')+path('M19 90l9-.5 4-7 5 3-5 9H15ZM56 81l5-3 12 11h6l1 5H62Z','#342934')+path('M27 83l7 1m-6 3l4 2m27-6 4 1m-2 3 4 1','none','#be825f',1.2):
 path('M31 72l14-9 14 8 9 17-3 8H27l-3-5Z','#231c32')+path('M27 93l6-5h11v6Zm27 1v-6h9l6 6Z','#b08774')
 const torso=david?
  path('M28 39 40 32l12 1 13 7-5 16 4 12-12 6-21-4 3-14Z','#ad845f')+
  path('M31 39l9-5 6 4-12 28M44 37l3 8 15-4M38 51l13-6m-13 12 15-5','none','#e7c294',1.4)+path('M32 61q15 4 29-3l2 6q-22 6-31 1Z','#37252e')+path('M48 60h8v6h-8z',`url(#${m})`)+path('M34 59q-13 1-12 12l3 8 14-2 1-12Z','#6e4437')+path('M23 68q7-4 15 1m-12 4h9','none','#db9b64',1.2):
  path('M29 40l10-7h14l15 7-6 14 4 22q-21 15-44 7l8-27Z',`url(#${f})`)+path('M30 40q15 11 35 0l-4 7q-16 10-30 2Z',`url(#${m})`)+path('M35 48l8 7-9 27m18-31-1 12 9 16M29 69l13-5 13 2 7 4','none','#e5c199',1.1)+path('M29 61q14 5 35-2v7q-23 6-37 0Z','#392738')+path('M42 62l4-4 6 2 2 4-6 4Z',`url(#${m})`)+path('M46 61l2-1 3 2-2 3Z','#94c6c7')
 const hair=david?path('M34 29 29 22l2-8 6-3 2-5 7 1 5-3 7 4 5 4 1 7-5 7-3-7-6-2-6 5-6 1-1 7Z','#4b312b')+path('M34 17q9-9 18-6m-7 5 9-2m5 2 1 3','none','#d39258',1.3):
  path('M33 31l1-14 22-4 9 10-1 10-6 9-12 5-11-8Z','#402733')+path('M35 29l2 9 8 5 12-8 3-9-5 7-6 1-5-3-4 2Z','#573343')+path('M31 19l-2-9 9 3 3-9 7 6 6-9 5 9 10-4-6 16q-17 5-32-3Z',`url(#${m})`)+path('M33 15l7 4 8-1 6-4 8 3M36 22q12 3 24-1','none','#ffe5af',1.3)+path('M49 11l4-4 3 5-4 4Z','#8ee1d6')
 const face=path('M37 22l5-5 15 2 3 7-3 10-8 5-9-6-4-6Z',`url(#${s})`)+path('M42 25l5-1 1 1m5-1 4 1m-7 3 1 3-3 1m-2 3 6 1','none','#503440',1.15)
 const armB=david?path('M31 41l-6 2-7 10-12-1-3 5 14 5 6-2 10-12Z',`url(#${s})`)+path('M10 53l-4 7m3-1 6 1','none','#d3a779',1.8):
  path('M32 40q-8-2-14 5L8 58l6 10 18-7 5-14Z',`url(#${f})`)+path('M8 58 4 60v6l7 3 6-3-3-6Z',`url(#${s})`)+path('M15 57l7 6','none','#e9c395',2)
 const hand=david?path('M59 38l8 2 7 12 12-6 4 3-14 11-7-1-9-11Z',`url(#${s})`)+path('M84 48q4-16 12-14 8 6-2 12l-6 4-2-2 7-6q3-5 0-5-5 3-7 11Z','#8f5938','#382730',1.1)+path('M92 38l5 1 1 4-4 3-4-3Z','#cdb899'):
  path('M62 40q8 0 12 6l11 9-1 9-11-5-9-6Z',`url(#${f})`)+path('M80 55l10 1 4 4-5 6-9-3Z',`url(#${s})`)+path('M86 14h3l-1 72h-3Z',`url(#${m})`)+path('M78 15l9-9 9 9-10 9Z',`url(#${m})`)+path('M82 15l5-4 4 4-5 4Z','#95c4c0')
 const aura=awake?`<circle cx="49" cy="31" class="mantle40" r="29" fill="none" stroke="${bright}" stroke-width=".87" stroke-dasharray="3 3"/><path d="M49 0l3 10-3 5-3-5ZM18 14l6 5-1 6-5-3ZM76 13l-6 7 2 6 6-5Z" fill="#ffdb93" opacity=".75"/>`:''
 return `<svg class="${mini?'friend':'traveler'} design47 ${awake?'regal40':''} ${david?'david47':'solomon47'}" viewBox="${mini?'18 2 62 63':'0 0 102 98'}" role="img" aria-label="${allies[i][0]} · ${signatures[i][0]}">${defs}${aura}<ellipse cx="49" cy="94" rx="36" ry="4" fill="#100e18" opacity=".65"/>
 <g class="actorCloth47">${tail}</g><g class="actorBody47">${feet}${torso}${armB}${face}${hair}${david?'<path fill="#dbc08f" d="m49 30 1-1 2 2-3 1z"/>':''}</g><g class="actorArm47">${hand}</g></svg>`
}
function giantArt47(){
 const plates=Array.from({length:40},(_,i)=>{const x=27+i%8*5.7+Math.floor(i/8)%2*2,y=46+Math.floor(i/8)*5.1;return `<path d="M${x} ${y}h5.3v3q-2.65 3.1-5.3 0Z" fill="${i%5===0?'#c27a53':i%4===0?'#4d3134':'#986042'}" stroke="#39232d" stroke-width=".65"/>`}).join('')
 const rivets=Array.from({length:18},(_,i)=>{const a=i*Math.PI/9;return `<circle cx="${24+Math.cos(a)*18}" cy="${65+Math.sin(a)*18}" r=".95" fill="#ffd498"/>`}).join('')
 return `<svg class="villain40 bronze40 designG47" viewBox="0 0 102 100" role="img" aria-label="골리앗" style="--vc40:#b87958;--vl40:#f3c59c">
 <defs><linearGradient id="g47B" x2="1" y2="1"><stop stop-color="#f0c496"/><stop offset=".23" stop-color="#ae775a"/><stop offset=".57" stop-color="#754838"/><stop offset="1" stop-color="#3b2834"/></linearGradient>
 <linearGradient id="g47S" x2="0" y2="1"><stop stop-color="#d2d2dc"/><stop offset=".4" stop-color="#978e9b"/><stop offset="1" stop-color="#392f3c"/></linearGradient></defs>
 <ellipse cx="52" cy="94" rx="45" ry="4.7" fill="#140f1b" opacity=".8"/>
 <g class="actorCloth47"><path d="M31 30 63 28 82 39 96 88 76 83 65 93 50 82 27 90 18 81Z" fill="#522c38" stroke="#211824"/><path d="M77 43q-6 23 10 43m-52-42q-3 20-14 40" fill="none" stroke="#ad6253" opacity=".58"/></g>
 <g class="actorBody47" stroke="#2b1c26" stroke-width="1.15" stroke-linejoin="round">
 <path d="M35 66 31 83l-13 6 1 6 24-1 4-8 4-19Zm24 0 1 19 10 9 23-1-1-5-16-7-4-18Z" fill="#3d303b"/>
 <path d="M27 44 38 35h24l15 8-5 25-12 12H42L27 68Z" fill="url(#g47B)"/>${plates}
 <path d="M27 69q22 7 47-4l-4 9q-20 11-39 2Z" fill="#583a3b"/><path d="M43 71l8-3 7 3-1 6-6 4-8-4Z" fill="url(#g47S)"/>
 <path d="m18 43 7-9 15 1 5 7-13 11-13-4Zm46-7 16-2 7 8-1 8-14 5-12-12Z" fill="url(#g47B)"/><path d="m20 42 11-4 7 2m34 0 10 1 3 3" fill="none" stroke="#e7b585" stroke-width="1.45"/>
 <path d="M39 20l7-8 20 4 5 10-5 11-11 8-13-8-4-7Z" fill="#b77d6a"/>
 <path d="M38 28l4 8 7 7 8 4 7-5 5-13-7 3-4 3-5-2-4 1-5-3Z" fill="#53343a"/><path d="M38 15l6-6 22 3 7 8-4 11-4 4-3-10-5-4-8 3-4 9-6-4Z" fill="url(#g47B)" stroke="#e4b383" stroke-width="1.15"/>
 <path d="M42 13Q43 6 53 4l17 2 8 6-11 1-12-3-12 8Z" fill="#834834"/><path d="m48 8 13-2 12 3m-31 9 9-4 16 4m-17 9 4 1m5 0 4-2m-7 10 3-1" fill="none" stroke="#efc099" stroke-width="1.1"/>
 </g>
 <g class="actorArm47 rivalProp40" stroke="#3a2832" stroke-width="1.5"><path d="M79 42 89 46 93 62 87 65 80 54l-7-4Z" fill="url(#g47B)"/>
 <path d="m84 58 5-5 9 4v8l-7 2Z" fill="#bd8a6c"/><path d="M87 85 92 19l3 1-4 66Z" fill="#754f42"/><path d="m92 25-3-10 7-14 4 15-6 10Z" fill="url(#g47S)"/><path d="m96 5-2 16" stroke="#e5cdd0" stroke-width=".8"/></g>
 <g class="actorShield47"><ellipse cx="24" cy="65" rx="21" ry="22" fill="#2f202c" stroke="#f2c18d" stroke-width="1.4"/><circle cx="24" cy="65" r="18" fill="url(#g47B)" stroke="#683f3e"/>${rivets}<circle cx="24" cy="65" r="8" fill="url(#g47S)" stroke="#e2a879" stroke-width="1.4"/><path d="M9 62l6-3m18 15 6-6m-28 7 4 2m17-25 5 4" stroke="#fbcaa3" opacity=".66" fill="none"/></g></svg>`
}
