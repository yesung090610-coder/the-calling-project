let c=sky.getContext('2d'),seed=55,R=()=>((seed=seed*16807%2147483647)/2147483647),b=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))};
let g=c.createLinearGradient(0,0,0,300);['#111437','#383674','#95679f','#ffb287','#715989','#10122e'].forEach((k,i)=>g.addColorStop(i/5,k));b(0,0,640,340,g)
for(let i=0;i<480;i++){let x=640*R(),y=R()*135;b(x,y,1,1,'#ffefd5aa');if(i%28==0){b(x-2,y,5,1,'#fff6');b(x,y-2,1,5,'#fff8')}}
let glow=c.createRadialGradient(446,150,1,446,150,169);glow.addColorStop(0,'#fff6bd');glow.addColorStop(.32,'#ffbd8188');glow.addColorStop(1,'#ffb36800');b(0,0,640,300,glow)
for(let i=0;i<65;i++){let x=R()*640,y=R()*120+55;for(let j=0;j<14;j++)b(x+R()*80,y+R()*9,4+R()*32,1+R()*2,'#ffdcc11c')}
function tree(x,y,h,k){b(x,y-h,2,h,k);for(let i=0;i<h*.86;i+=2){let w=Math.floor(i*(.1+.14*R()));b(x-w,y-h+i,2*w+2,2,k)}}
for(let l=0;l<3;l++)for(let x=0;x<640;x++){let y=186+l*24-Math.abs(x-430)*.19+15*Math.sin(x*.036+l*8)+6*Math.sin(x*.12)+R()*3;b(x,y,1,320,['#936188','#594878','#34305c'][l]);if(l==2&&R()<.4)tree(x,y+5,R()*18,'#34305c')}
function tower(x,y,w){b(x-w,y,2*w,209-y,'#403459');b(x-w,y,w*.65,209-y,'#765173');b(x+w-3,y,3,209-y,'#2a284d');for(let i=0;i<w*3;i++)b(x-i*.42,y-w*3+i,1+i*.84,1,i%7?'#302849':'#4d3963')
b(x,y-w*3-7,1,8,'#49324e');b(x+1,y-w*3-7,7,3,'#b74455')
for(let j=y+4;j<195;j+=10)for(let a=x-w+3;a<x+w-1;a+=5)b(a,j,2,5,R()<.53?'#ffcc80':'#292343');b(x-w-2,y-1,w*2+4,2,'#b97b78')}
for(let i=0;i<48;i++)tower(380+R()*127,172+R()*25,3+Math.floor(R()*4))
for(let [x,y,w] of [[417,134,8],[469,129,7],[444,104,12],[432,141,9],[458,151,10],[399,161,6],[482,162,6],[443,169,12]])tower(x,y,w)
for(let i=1;i<16;i++){b(444-i,37-i,i*2,40+i*2,'#ffdc800b')}b(443,33,3,30,'#fffac9');b(435,42,19,3,'#fffac9')
for(let x=0;x<640;x++){let y=189+Math.abs(x-444)*.49+Math.sin(x*.22)*3+R()*5;b(x,y,1,200,'#292345');if(R()<.3)tree(x,y+8,10+R()*23,'#292345')}
for(let x=0;x<640;x++){let y=246+Math.sin(x*.024)*12+R()*3;b(x,y,1,120,'#171832');if(x>520||x<310)tree(x,y+9,R()*55,'#171832')}
for(let i=0;i<110;i++){let w=2+i*i*.005,x=444+Math.sin(i*.077)*i*.53;b(x-w,212+i,2*w,1,i%5?'#9a6572':'#d99475');for(let j=0;j<4;j++)b(x-w+R()*w*2,212+i,1+R()*7,1,'#51395b')}
for(let i=0;i<1300;i++){let x=640*R(),y=260+R()*65;if(Math.abs(x-444-Math.sin((y-212)*.077)*(y-212)*.53)>(y-212)**2*.005+6)b(x,y,2,2+R()*4,['#463562','#b17798','#665184','#fec883'][i%4])}
for(let i=0;i<38;i++)tree(i%2?R()*145:640-R()*93,320,70+R()*175,'#0d1029')
let hero=['    aaab','   adddab','  adffffdb','  aefffeeb','  aeeeeeeb','   bbbbb','  rrrrrrr','  rrrrcrra',' rrrrccrbda',' rrrcccrbaab','rrrcccrrbb b','rrcccrrrbb b','rcccrrrcbb b','cccrrccbbb b','  bbb bbb  b','  bbb bbb  b'];hero.forEach((row,y)=>[...row].forEach((p,x)=>{if(p!=' ')b(382+x*3,219+y*3,3,3,({a:'#f7cf94',b:'#15142e',c:'#872a50',d:'#d88c62',e:'#555079',f:'#bdb6cf',r:'#ea564f'})[p])}))
