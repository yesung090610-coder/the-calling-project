"""Rebuild the original story-only Eden map art. No external imagery."""
import math
import random
from pathlib import Path
rng = random.Random(107)
svg = ['<svg xmlns="http://www.w3.org/2000/svg" width="1180" height="580" viewBox="0 0 1180 580"><defs>']
add = svg.append
def brush(d,f,**kw):
    a=' '.join(f'{k.replace("_","-")}="{v}"' for k,v in kw.items())
    add(f'<path d="{d}" fill="{f}" {a}/>')
def spot(x,y,rx,ry,fill,opacity=1):
    add(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{fill}" opacity="{opacity}"/>')
def stamp(name,x,y,scale):
    key="tree-"+name if name.startswith(("oak","fir")) else name
    add(f'<use href="#{key}" transform="translate({x:.1f} {y:.1f}) scale({scale:.2f})"/>')
def grad(name,stops,radial=False):
    tag='radialGradient' if radial else 'linearGradient'
    at='cx="31%" cy="21%" r="89%"' if radial else 'x2=".28" y2="1"'
    add(f'<{tag} id="{name}" {at}>')
    for off,c in stops:
        add(f'<stop offset="{off}" stop-color="#{c}"/>')
    add(f'</{tag}>')
def setpaint(name,a,b,c,radial=False): grad(name,[(0,a),(.46,b),(1,c)],radial)
for i in [
 ('ground','bbd693','7db27c','396f5f'),('sunrise','fff8c6','dbe8ab','a3c793',True),('upper','a8c883','9ac181','72a676'),
 ('meadow','d6dc94','a8c879','659961'),('ledge','b9b281','82916d','4a695e'),('cliff','979d89','7a846f','536864'),
 ('water','79caae','51b0a9','367f89'),('bank','bed098','9bc1a2','7cac8e'),('lake','91d7b1','5cbab1','3d8c95',True),
 ('road','eadca4','e3cc91','b9a367'),('rock','b5bda5','8b9b86','536e65'),('groveLight','f5f0b4','d6e4a0','82ac79',True),
 ('trunk','87724a','594f38','384330'),('firLemon','dce486','99b861','4a8650',True),('firTeal','abce84','689f71','356653',True),
 ('firDark','92be76','5a9867','285943',True),('oakLemon','d9e37a','9ebf63','527f4d',True),('oakTeal','abd48b','76aa70','3b7655',True),
 ('oakDark','91bf80','559763','2b624b',True),('oakAmber','f0df83','b3bf62','648952',True)]: setpaint(*i)
add('<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".53" numOctaves="3" seed="36"/><feColorMatrix type="saturate" values="0"/></filter>')
add('<g id="stone">')
spot(4,0,25,9,'#344e44',.33)
brush('M-24-2l5-12 13-13 16 1 12 14 5 13-16 6-23-1Z','url(#rock)')
brush('M-20-13-6-26 9-25 17-15 1-9l-12 1Z','#c2c7ab',opacity='.65')
brush('m8-15 13 3 6 13-16 6-6-7zm-25 1 8 10-8 8-7-6z','#516e63',opacity='.58')
brush('m-21-5 11-2 3 6-5 4 16-2 8 4-20 3Z','#92ab65',opacity='.72')
add('</g><g id="brush">')
brush("M-16 6q-3-7 2-11 3-7 9-5 5-10 13-3 8-4 12 2 6 4 4 10-12 6-25 5Z","url(#oakTeal)")
brush("M-12-1q4-7 10-5 5-7 12-4m-4 7q5-5 10-4","none",stroke="#dfe896",stroke_width="1.3",opacity=".69")
add('</g>')
tree_names=['oakLemon','oakTeal','oakDark','oakAmber','firLemon','firTeal','firDark']
for name in tree_names:
    oak=name.startswith('oak')
    add(f'<g id="tree-{name}">')
    spot(12,0,43 if oak else 30,12,'#294e42',.33)
    brush('M-8 5Q-3-14-6-38l-12-16 13 7 2-22 8 1-1 18 14-12 2 4-14 19q5 19 5 42Z','url(#trunk)')
    brush('M-7 0Q-3-16-4-32','none',stroke='#a18c56',stroke_width=2,opacity=.59,stroke_linecap='round')
    if oak:
        d='M-34-29Q-49-32-43-47q-11-13 4-21-1-12 16-15 9-18 23-14 12-8 25 3 15-1 18 15 15 2 16 17 11 12-3 21 3 12-20 16-18 12-36 2-14 7-34-6Z'
        shade='M-33-42q4 19 22 12 19 13 29 1 8 5 22 1 11-4 9-16-12 13-28 7-5 8-20 3-10 4-23-4Z'
        clumps=[(-24,-57,17,11),(-20,-72,16,11),(-7,-84,14,11),(9,-80,15,12),(23,-68,17,10),(34,-55,16,12),(-6,-61,20,13),(14,-49,19,13),(-19,-44,14,12)]
    else:
        d='M-30-16q4-8 13-21l-10 3 12-15-6 1 12-15-5 1 9-17-3 0 9-19 9 19-4 0 10 17-5-1 13 15-5-1 12 15-10-4 14 21-16 5-21-2-17 2Z'
        shade='M-27-21q13 6 27-3 13 6 26 4-8 8-27 5-11 3-26-6Zm6-16q13 4 21-4 10 4 23 3-9 6-23 3-11 3-21-2Z'
        clumps=[(-13,-28,9,3),(-10,-41,9,3),(-5,-53,6,3),(-5,-63,6,3),(-2,-74,4,3),(7,-23,11,2),(8,-45,6,2)]
    brush(d,f'url(#{name})')
    brush(shade,'#325d46',opacity=.34)
    for x,y,rx,ry in clumps:
        brush(f'M{x-rx} {y+2}q{rx*.45:.1f} {-ry*1.4:.1f} {rx:.1f} {-ry:.1f}t{rx:.1f} {ry*.68:.1f}q{-rx:.1f} {-ry*.66:.1f} {-rx*2:.1f} {ry*.31:.1f}', '#ecf3b0',opacity=.31)
        for _ in range(4):
            spot(x+rng.uniform(-rx*.7,rx*.7),y+rng.uniform(-ry*.9,ry*.7),rng.uniform(1.3,3.3),rng.uniform(.6,1.3),'#fbf4bc',.25)
    add('</g>')
add('</defs><rect width="1180" height="580" fill="url(#ground)"/>')
def land(d,c,**kw): brush(d,f'url(#{c})',**kw)
land('M0 0H1180V201Q1112 171 1031 163q-223 66-362-7Q553 82 404 148Q229 203 0 131Z','sunrise')
land('M0 117Q110 54 212 59q108 10 165 59 85 15 174-27 126-55 246-16L958 93Q1103 33 1180 81v106q-205-36-275 1-79 23-210-7l-226-17Q198 238 0 169Z','upper')
land('M0 216q104-40 140-40 101-55 213 10 104 39 233-24 182-70 377-15 133-46 217-5v221l-209 1-162-17Q721 306 629 341q-185 47-303-39L0 377Z','meadow')
land('M0 324q116 20 178 1 96-48 190-35 140-22 220 43 98 27 166-11 190-71 426-14v272H0Z','meadow')
ledge='M0 381q91 23 196-11 108-36 195-3 98 51 194 29 125-31 226-38 162 30 369-28'
land(ledge+'v33q-109 63-284 56-144-16-260 24-146 62-265-15Q200 402 95 464L0 471Z','ledge',opacity='.79')
land('M0 406q136 32 195-15 68-37 173-8 116 55 216 43 168-24 269-38 117 31 327-24v25q-125 69-294 43-115 2-232 40-145 34-278-36Q223 416 141 460q-56 35-141 38Z','cliff',opacity='.58')
brush('M0 560q121-55 211-61 80-6 145 17 76 32 153 34 182 18 346-38 116-18 325 13v55H0Z','#78a76d')
brush(ledge,'none',stroke='#d4cf90',stroke_width=5,opacity=.54)
for _ in range(77):
    x=rng.uniform(-5,1185);y=416+math.sin(x/92)*21+rng.uniform(-18,21)
    brush(f'M{x:.1f} {y:.1f}q{rng.uniform(-6,7):.1f} 7 {rng.uniform(-4,10):.1f} 20','none',stroke=rng.choice(['#566d58','#899478','#b6ac81']),stroke_width='2.5',opacity=.39)
for _ in range(660):
    x,y=rng.uniform(2,1178),rng.uniform(120,578)
    spot(x,y,rng.uniform(.7,3.5),rng.uniform(.35,1.5),rng.choice(['#e5e5a0','#bcd38a','#4d9064','#dbd596','#70a35f','#f1e9a9']),rng.choice([.25,.43,.52,.65]))
for _ in range(84):
    x,y=rng.uniform(4,1176),rng.uniform(190,574)
    brush(f'M{x:.1f} {y:.1f}q1-5 5-6m-5 6q-3-4-6-5','none',stroke='#5c9364',stroke_width=1.3,opacity=.71)
river='M222-25q40 57 23 113-11 45 59 76 52 23 67 79 13 54 65 59 35-2 82-24 49-22 64 20 15 37-24 73-20 23-1 48 26 29 88 42 90 15 178 52 85 58 139 73'
for pool in [
 'M714 29q43-26 99-18 116 14 126 63 8 33-38 57-40 28-124 30-67 15-135 3-42-8-47-33-5-33 30-49 37-18 89-53Z',
 'M692 403q108-27 173 7 34 30 97 42 123 9 154 30 37 32 8 53-32 37-151 33-74-3-134-25-39-14-119-18-96-5-118-28-53-56 90-94Z']:
    land(pool,'lake',stroke='url(#bank)',stroke_width=11)
for color,w in [('#4f8f7b',53),('url(#bank)',45),('url(#water)',32)]:
    brush(river,'none',stroke=color,stroke_width=w,stroke_linecap='round')
brush(river,'none',stroke='#93d6b4',stroke_width=3,stroke_dasharray='15 19 24 28',stroke_linecap='round',opacity=.58)
land('M164 580q-25-37-78-32-50 4-86 8v24Z','water',stroke='#9bc39a',stroke_width=5)
brush('M363 228q14 6 28 4l17 45q-14 7-37 3Z','#def2d6',opacity=.83)
brush('m368 233 11 39m-3-39 12 43m-4-44 14 42m-5-41 12 37','none',stroke='#f7ffe6',stroke_width=2,opacity=.66)
spot(392,277,23,6,'#e4f5d4',.62)
for cx,cy,rx,ry in [(776,89,118,35),(748,468,69,29),(950,510,123,27)]:
    for _ in range(35):
        x=cx+rng.uniform(-rx,rx);y=cy+rng.uniform(-ry,ry)
        brush(f'M{x:.1f} {y:.1f}q5 -1 {rng.uniform(7,22):.1f} 0','none',stroke=rng.choice(['#dbf7d8','#a8e5cb','#367e8a']),stroke_width=rng.uniform(.7,1.7),stroke_linecap='round',opacity=.48)
def grove(x,y,rx,ry,n,lo,hi,names):
    trees=[]
    for _ in range(n):
        phi=rng.random()*math.tau;amp=math.sqrt(rng.random())
        trees.append((y+math.sin(phi)*ry*amp,x+math.cos(phi)*rx*amp,rng.uniform(lo,hi),rng.choice(names)))
    for b,a,s,name in sorted(trees): stamp(name,a,b,s)
far=['firTeal','firLemon','oakTeal','oakLemon']
for x,y,rx,ry,n in [(71,216,92,42,21),(206,183,87,54,22),(361,162,72,34,19),(472,193,85,40,22),(574,183,56,33,12),(916,169,75,40,17),(1007,125,67,32,15),(1118,96,90,36,17),(1131,239,60,58,19)]:
    grove(x,y,rx,ry,n,.29,.64,far)
land('M979 148q41-70 94-46 67 35 33 77-51 38-121 9-26-13-6-40Z','groveLight',opacity=.88)
road='M-35 561 C26 566 82 541 121 505 S181 483 222 453 C274 430 291 367 320 348 C352 323 382 326 420 358 C449 383 462 419 518 421 C563 422 592 405 612 365 C642 321 650 282 682 264 C712 244 747 251 790 245 C830 238 880 253 918 237 C954 221 962 187 991 171 C1012 158 1041 150 1053 132 C1070 113 1111 105 1141 116'
for color,w,op in [('#6c724a',34,.64),('#aa9865',28,1),('url(#road)',22,1),('#fbebaf',9,.45)]:
    brush(road,'none',stroke=color,stroke_width=w,stroke_linecap='round',stroke_linejoin='round',opacity=op)
brush(road,'none',stroke='#7b8356',stroke_width=2,stroke_linecap='round',stroke_dasharray='1 13 3 7 2 31',opacity=.48,transform='translate(0 6)')
add('<g transform="translate(563 414) rotate(-10)">')
spot(2,6,25,13,'#304b37',.42)
brush('M-23-12h47v24h-47Z','#a78b57',stroke='#6c6545',stroke_width=2.5)
for x in range(-20,24,6):
    brush(f'M{x} -11v22','none',stroke='#dfbc7b',stroke_width=2,opacity=.87)
brush('M-24-12h49m-49 26h49','none',stroke='#e5c99a',stroke_width=2,stroke_linecap='round')
add('</g>')
land('M1029 153q38 11 79-12l12 12q-35 25-74 19Z','cliff',opacity=.81)
land('M1033 140q21-26 51-29l23 19q-35 25-74 23Z','groveLight',opacity=.76)
for x,y,s in [(989,138,.42),(1103,144,.75),(1082,160,.56),(1132,156,.38),(1018,179,.30),(517,342,1.1),(487,335,.65),(495,354,.53),(134,447,.78),(161,444,.67),(184,447,.40),(844,324,1.03),(869,318,.74),(887,326,.55),(355,484,.94),(384,479,.72),(406,483,.60),(954,398,1.1),(973,405,.69),(715,201,.56),(724,193,.39)]:
    stamp('stone',x,y,s)
for x,y,s,n in [(1058,128,.78,'oakAmber'),(1075,116,1.22,'oakAmber'),(1101,125,.77,'oakLemon'),(1039,125,.62,'oakLemon')]:
    stamp(n,x,y,s)
near=['oakLemon','oakTeal','oakDark','firTeal','firDark','oakAmber']
for x,y,rx,ry,n,lo,hi in [
 (36,450,56,51,14,.43,.88),(60,578,56,33,16,.45,.96),(166,563,60,39,12,.44,.82),
 (214,298,67,55,16,.39,.79),(286,502,60,51,16,.45,.79),(367,281,49,17,7,.35,.65),
 (434,490,66,35,16,.36,.80),(532,216,75,27,18,.37,.77),(598,533,59,30,14,.49,.84),
 (687,346,53,20,11,.38,.70),(788,552,79,26,17,.47,.89),(838,361,70,28,16,.43,.78),
 (976,294,53,22,12,.40,.82),(1080,369,74,45,20,.41,.94),(1141,548,77,38,18,.46,1.04)]:
    grove(x,y,rx,ry,n,lo,hi,near)
for x,y,s in [(73,500,.9),(109,537,.8),(172,484,.65),(259,411,.68),(294,403,.74),(342,338,.52),(377,306,.79),(397,383,.80),(445,388,.44),(482,445,.61),(542,444,.83),(588,388,.55),(621,332,.78),(659,304,.79),(709,283,.67),(742,230,.52),(771,271,.63),(814,223,.53),(865,273,.89),(889,218,.62),(972,197,.64),(991,213,.65),(1042,158,.62),(1096,166,.76)]:
    stamp('brush',x,y,s)
for x0,y0 in [(66,499),(171,496),(272,465),(309,323),(396,321),(425,442),(472,347),(612,416),(658,303),(804,270),(905,214),(988,214),(1050,159),(862,425)]:
    for _ in range(9):
        x=x0+rng.gauss(0,12);y=y0+rng.gauss(0,6)
        brush(f'M{x:.1f} {y:.1f}q2-2 1-6','none',stroke='#4e8a50',stroke_width=1,opacity=.65)
        spot(x+1,y-6,rng.uniform(1,2.3),rng.uniform(1,1.6),rng.choice(['#f1eaa3','#f0d0ad','#f3ecd4','#c790b5']),.92)
add('<rect width="1180" height="580" filter="url(#paper)" opacity=".085" style="mix-blend-mode:multiply"/></svg>')
Path(__file__).resolve().parents[1].joinpath('web','eden-map107.svg').write_text('\n'.join(svg)+'\n',encoding='utf-8')
