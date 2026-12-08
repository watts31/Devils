const get=async u=>(await fetch(u,{headers:{'User-Agent':'Mozilla/5.0'}})).json();
const id=2026020484;
const pbp=await get(`https://api-web.nhle.com/v1/gamecenter/${id}/play-by-play`);
for(const p of pbp.plays.filter(p=>p.typeDescKey==='goal'))console.log('PBP',p.periodDescriptor?.number,p.timeInPeriod,JSON.stringify(Object.fromEntries(Object.entries(p.details||{}).filter(([k])=>/clip|video|highlight/i.test(k)))));
const sb=await get('https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard');
const ev=sb.events.find(e=>/Devils/.test(e.name)); console.log('ESPN',ev?.id,ev?.status?.type?.description);
const sm=await get(`https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/summary?event=${ev.id}`);
for(const v of sm.videos||[])console.log('VID',v.headline,'|',v.duration,'|',(v.links?.source?.HD?.href||v.links?.source?.href||'').slice(0,90));
console.log('NVIDS',(sm.videos||[]).length);
