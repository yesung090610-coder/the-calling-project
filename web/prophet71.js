// Articulated on a 122 × 140 grid. Static transforms belong to the enclosing rig.
function prophet71(awake){
 const accent=awake?'#93fff5':'#31d8df'
 return `<g class="prophet71" stroke="#29192a" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">
 <ellipse cx="59" cy="131" rx="43" ry="5" fill="#22152b" opacity=".4" stroke="none"/>
 <g class="mantle71">
  <path d="M55 47Q29 46 22 71T1 111L19 109 10 119Q44 118 63 104L78 52Z" fill="#76152c"/>
  <path d="M47 53Q33 63 27 83T7 108Q28 103 39 83L24 110Q42 105 54 79" fill="#c82932" stroke="none"/>
  <g class="ink81" stroke="none"><path d="M13 103Q34 80 31 67Q33 88 13 103M22 112L42 88 34 107Z" fill="#f35639"/><path d="M36 105L49 73 41 93 29 105Z" fill="#451633"/></g>
  <path d="M43 57Q32 67 28 90L12 107Q32 101 41 83L30 109Q48 101 52 76Z" fill="#550e2a" stroke="none"/>
  <path d="M37 71Q29 101 9 109M21 115Q43 108 48 93" fill="none" stroke="#ff884b" stroke-width="1"/>
  <path d="M4 110L19 107M16 116Q34 114 48 106" stroke="#ffc875" fill="none"/>
 </g>
 <g class="trailLeg56"><path d="M37 89L57 91 44 121 49 128Q33 133 22 128L32 115Z" fill="#492836"/><path d="M33 113L44 117M27 122L37 126" stroke="#da9750"/></g>
 <g class="plantLeg56"><path d="M60 91L79 90 84 118Q102 124 97 130H72L69 118Z" fill="#4d2931"/><path d="M70 117L82 114M76 125L89 121" stroke="#e3a85a"/></g>
 <g class="body56">
  <circle class="edenAimPoint127" cx="61" cy="65" r="1" fill="none" stroke="none" pointer-events="none"/>
  <path d="M46 50L73 49 83 74 76 84 92 115 63 121 54 109 47 121 21 114 42 81 35 64Z" fill="#d8bba0"/>
  <path d="M58 66L75 65 70 87 83 114 67 116 57 95 47 114 34 111 53 79Z" fill="#fff6d8" stroke="none"/>
  <path d="M56 81L41 117 29 114 48 77M68 80L75 116 82 115 75 77" fill="#173e54" stroke="#ecb35d"/>
  <g class="ink81" stroke="none">
   <path d="M44 85L77 81 79 92 68 87 61 97 63 87 49 91 40 106Z M53 98L49 114 43 114Z M73 89L84 111 79 111Z" fill="#5f3647" opacity=".47"/>
   <path d="M60 90L70 114 65 115Z M44 95L36 111 33 110Z" fill="#fff8df"/>
   <path d="M41 100L44 105 39 109 37 104ZM74 100L78 104 76 109 72 104Z" fill="#f9c575"/>
  </g>
  <path d="M40 75L78 72 79 84 39 87Z" fill="#603036"/>
  <path d="M41 80L78 77M24 111L46 117M64 117L89 112" stroke="#ffcc67" fill="none"/>
  <path d="M56 81L64 72 72 79 65 87Z" fill="#ffc363"/><path d="M60 80L64 76 68 79 65 83Z" fill="${accent}"/>
  <g class="backArm56"><path d="M42 50Q29 51 26 66L17 84 34 93 51 65Z" fill="#ecdbc7"/>
   <path d="M20 75L40 83 35 93 16 85Z" fill="#176072" stroke="#ffcc72"/>
   <path d="M21 87L32 91 28 101 20 100 15 95Z" fill="#ca7445"/>
  </g>
  <path d="M39 43Q23 49 26 65L43 69 65 58 80 69 86 53Q73 42 39 43Z" fill="#bb2532"/>
  <path d="M27 62L41 66 61 55 80 66" stroke="#ffc76b" fill="none"/>
  <g stroke="#ffcf69" stroke-width="1" fill="#9b2832">
   <path d="M27 59Q42 67 60 52M29 64Q46 72 61 58" fill="none"/>
   <path d="M30 60l3-2 3 4-4 1zM38 62l3-3 3 3-3 3zM46 61l2-4 4 1-2 4z" fill="#ffe6a0"/>
   <circle cx="37" cy="55" r="6" fill="#a3551f"/><path d="M37 50l4 5-4 5-4-5Z" fill="${accent}"/>
   <path d="M37 51l-2 4h2Z" fill="#fff" stroke="none"/>
   <path d="M44 91l3 4-5 3-1-4ZM72 90l4 3-1 5-4-4ZM33 110l3-2 2 4-3 2ZM76 110l3-3 2 4-3 2Z" fill="#ffdb86"/>
  </g>
  <g class="leadArm56">
   <path d="M74 53Q85 48 89 60L92 69 102 61 108 79 88 86Q76 83 72 67Z" fill="#fae6bd"/>
   <path d="M90 65L96 82 105 78 100 60Z" fill="#215269" stroke="#ffc065"/>
   <g class="elbow71"><g class="rod71">
    <path d="M99 129L102 39Q89 28 98 15Q107 4 117 17L117 26 111 23Q109 14 104 20Q99 26 109 35L104 130Z" fill="#98512b"/>
    <path d="M101 123L105 39Q91 26 102 15L110 13" fill="none" stroke="#ffd16a" stroke-width="2.5"/>
    <path d="M98 37L112 36 109 45 101 45Z" fill="#ffc653"/>
    <path d="M109 18L115 26 109 34 104 27Z" fill="${accent}" stroke="#fff2b8"/>
    <path d="M109 18L109 27 104 27Z" fill="#e0ffff" stroke="none"/>
    <path d="M109 27L115 26 109 34Z" fill="#047891" stroke="none"/>
    <path d="M98 38L110 41 101 44M101 85L107 82M101 109L106 105M102 119L105 115" stroke="#ffde79" stroke-width="1.35" fill="none"/>
    <circle class="spark71" cx="109" cy="26" r="8" stroke="${accent}" fill="none"/>
    <path d="M100 51L109 49M100 55L109 53M99 93L107 91M99 97L107 95" stroke="#ffce7b"/>
   </g><path d="M97 65Q98 57 103 61L110 60Q115 64 111 72L106 76 98 74Z" fill="#e99b66"/>
   <path d="M104 65L111 64M105 69L111 68" stroke="#934839" fill="none"/></g>
  </g>
  <g class="head56">
   <path d="M42 54L26 59 32 49 19 51 29 41 21 39 31 31Q24 15 47 9L44 4 57 6Q84 3 89 24L84 42 92 53 73 49Z" fill="#aaa2ba"/>
   <path d="M43 20Q58 9 82 19L84 37 77 48 58 49 44 41 40 31Z" fill="#b46041"/>
   <path d="M58 21L80 19 82 36 75 44 56 38Z" fill="#f0a86d" stroke="none"/>
   <path d="M46 34Q37 28 39 39Q40 45 47 43L43 55 51 50 48 62 56 57Q57 70 70 76L68 68 80 72 78 61 86 65 83 51 88 53 83 37 76 43 64 41 53 35Z" fill="#e6e0da"/>
   <path d="M51 43L55 53 57 49 64 66 64 56 74 66 71 54 81 59 78 48" stroke="#fff9eb" stroke-width="3" fill="none"/>
   <g class="ink81" stroke="none">
    <path d="M48 43L53 51 50 49 50 55 46 56Z M52 46L58 53 57 47 62 52 61 59 56 54 54 57Z M66 52L70 60 72 56 76 66 68 62Z M76 48L82 55 80 46 84 59 77 55Z" fill="#aca1b5"/>
    <path d="M60 51Q67 58 65 66L63 57Z M71 51L75 54 79 60 74 57Z M52 40L58 44 54 43Z" fill="#fffdf2"/>
    <path d="M51 28L65 31 56 31 51 35ZM73 30L83 26 82 29Z" fill="#a05642"/>
   </g>
   <path d="M62 46Q69 41 77 47L70 50Z" fill="#532937"/>
   <path d="M70 39Q62 37 53 46L65 45 70 42 79 46 84 45 77 39Z" fill="#fff3cf"/>
   <g class="gaze56"><path d="M54 30L65 32Q61 39 54 34ZM75 32L82 29Q83 35 77 35Z" fill="#fffad0"/>
    <path d="M61 32V35M80 31V33" stroke="#153946" stroke-width="3"/>
    <path d="M62 32h.5M81 31h.5" stroke="white"/>
   </g>
   <path d="M52 25Q60 24 66 30L54 28ZM73 29L82 24 83 26Z" fill="#fff9ed" stroke-width="1"/>
   <path d="M71 32L74 37 70 38" fill="none" stroke="#994431"/>
   <path d="M35 32L29 25 39 20Q33 12 48 10L44 4 58 6Q79 0 89 20L76 15 81 22 64 16 67 21 53 18 47 32 46 23Z" fill="#ede9df"/>
   <path d="M36 19Q46 9 64 10M46 16Q61 7 77 13M28 44L38 37" stroke="#fffbdc" stroke-width="3" fill="none"/>
   <g class="ink81" stroke="none"><path d="M39 19Q48 11 57 11L46 17 57 15 48 20Z M58 7Q77 5 83 16L75 12 76 15Z M32 49L43 41 36 51Z" fill="#b6a6b2"/><path d="M54 10L65 6 72 9 65 8Z M27 48L39 39 32 47Z" fill="#fffdf1"/></g>
   <g stroke="none">
    <path d="M51 15Q27 22 12 13Q17 22 35 26L16 32Q33 34 43 28L25 44Q46 35 51 15" fill="#b2a2a7" stroke="#422a36" stroke-width="1.2"/>
    <path d="M15 16Q25 26 48 17Q34 28 15 16M20 31Q39 28 43 24Q37 32 20 31M33 39L44 28 42 33Z" fill="#fff3db"/>
    <path d="M47 15Q67 1 83 16Q69 8 62 13L66 9Z M55 51Q63 55 63 62L59 56ZM69 51Q76 55 79 64L74 58Z" fill="#fffef6"/>
   </g>
   <path d="M37 22Q56 12 82 20L82 23Q64 17 38 26Z" fill="#cc873b" stroke="#784028" stroke-width="1"/>
   <path d="M65 19L70 13 75 20 70 25Z" stroke="#ffdb78" fill="${accent}"/>
  </g>
 </g></g>`
}
function staff71(actor,kind,hit,pace){
 const rig=actor.querySelector?.('.prophet71')
 if(!rig)return
 const angle=[38,-19,12][kind],raise=[-18,-47,-36][kind],beat=[.72,.46,.63][kind]
 const jewel=rig.querySelector('.spark71')
 jewel?.animate?.([{opacity:0},{opacity:1,strokeWidth:4,offset:beat},{opacity:.3,offset:.8},{opacity:1,strokeWidth:1}],{duration:hit/pace})
 const timing={duration:(hit+510)/pace}
 for(const [name,prep,release] of [
  ['body56','translate(-3px,3px) rotate(-5deg)','translateX(3px) rotate(4deg)'],
  ['leadArm56','rotate('+raise+'deg)','rotate(8deg)'],
  ['elbow71','translateY(-6px)','translateY(3px)'],
  ['rod71','rotate('+[9,35,24][kind]+'deg)','rotate('+angle+'deg)'],
  ['backArm56','rotate(18deg)','rotate(47deg)'],
  ['head56','rotate(-9deg)','rotate(6deg)'],
  ['mantle71','rotate(9deg)','rotate(24deg)'],
  ['trailLeg56','rotate(4deg)','rotate(10deg)'],
  ['plantLeg56','rotate(-4deg)','rotate(-9deg)']
 ]){
  const cue=hit/(hit+510)
  rig.querySelector('.'+name)?.animate?.([{transform:'none'},{transform:prep,offset:cue*(beat-.16)},{transform:prep,offset:cue*beat,easing:'ease-in'},{transform:release,offset:cue*(kind===1?.80:.96)},{transform:release,offset:cue+.025},{transform:'none'}],timing)
 }
}
