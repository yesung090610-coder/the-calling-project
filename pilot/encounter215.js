// Stateless parameters for the opt-in 5 × 6 pilot. Six reusable visual roots,
// but each wave starts six new encounters without carrying poison or selection.
export const encounter215={
 count:6, modelScale:.82, row:i=>i<3?0:1, species:i=>i<3?'가시덤불':'엉겅퀴',
 name(i){return (i<3?'전':'후')+(i%3+1)+' '+this.species(i)},
 health(w,i){return (i<3?42:38)+(w-1)*7+(i%3)*2},
 strike(w){return 2+w},
 targetable(foes,i){return !!foes[i]?.hp&&(i<3||!foes.slice(0,3).some(f=>f.hp))},
 // Three readable pairs, not a simultaneous six-unit burst. Every surviving
 // enemy gets one actual attack; targets are chosen anew as the next lane acts.
 groups(foes){return [[0,3],[1,4],[2,5]].map(g=>g.filter(i=>foes[i].hp)).filter(g=>g.length)},
 alliedFront(allies){const front=[1,3].filter(i=>allies[i]?.hp);return front.length?front:allies.map((a,i)=>a.hp?i:-1).filter(i=>i>=0)}
}
