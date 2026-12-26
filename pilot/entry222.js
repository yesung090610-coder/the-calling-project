// Public Eden entrances all open one campaign. Preserve fragments and unrelated
// URL parameters. replaceState changes neither history length nor the document.
export function normalizedEden222(href){
 const u=new URL(href);for(const k of ['hero','playback','team','enemies','roster'])u.searchParams.delete(k)
 for(const k of ['release','v'])if(u.searchParams.has(k))u.searchParams.set(k,'252')
 u.searchParams.set('team','5');u.searchParams.set('enemies','6');u.searchParams.set('roster','221')
 return u
}
export function enterEden222(loc,history){
 const u=normalizedEden222(loc.href)
 if(u.href!==loc.href)try{history.replaceState(history.state,'',u.pathname+u.search+u.hash)}catch{}
 // Still use the current campaign if an embedded view forbids history writes.
 return u.search
}
