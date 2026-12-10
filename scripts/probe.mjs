const get=async u=>{const r=await fetch(u,{headers:{'User-Agent':'Mozilla/5.0'}});return r};
const J=async u=>(await get(u)).json();
const id=2026020494;
const s=await J('https://api-web.nhle.com/v1/club-schedule-season/NJD/now');
const last=s.games.filter(g=>['OFF','FINAL'].includes(g.gameState)).pop(); console.log('LAST',last.id,last.gameDate);
const gid=last.id;
const pbp=await J(`https://api-web.nhle.com/v1/gamecenter/${gid}/play-by-play`);
const types={};for(const p of pbp.plays){types[p.typeDescKey]=(types[p.typeDescKey]||0)+1}
console.log('TYPES',JSON.stringify(types));
for(const k of ['goal','shot-on-goal','blocked-shot','missed-shot','penalty','faceoff','hit','takeaway','giveaway']){const p=pbp.plays.find(x=>x.typeDescKey===k);console.log('PLAY',k,JSON.stringify({o:p?.eventOwnerTeamId,t:p?.timeInPeriod,per:p?.periodDescriptor?.number,sit:p?.situationCode,d:p?.details}))}
console.log('ROSTER',JSON.stringify(pbp.rosterSpots?.[0]),'teams',pbp.homeTeam?.id,pbp.homeTeam?.abbrev,pbp.awayTeam?.id,pbp.awayTeam?.abbrev);
const sc=await J(`https://api.nhle.com/stats/rest/en/shiftcharts?cayenneExp=gameId=${gid}`);
console.log('SHIFTS',sc.total,JSON.stringify(sc.data?.slice(0,2)),JSON.stringify(sc.data?.find(x=>x.typeCode!==517)));
const bx=await J(`https://api-web.nhle.com/v1/gamecenter/${gid}/boxscore`);
console.log('BOXF',JSON.stringify(bx.playerByGameStats?.homeTeam?.forwards?.[0]));
console.log('BOXG',JSON.stringify(bx.playerByGameStats?.homeTeam?.goalies?.[0]));
for(const f of ['skaters','goalies','teams']){const r=await get(`https://moneypuck.com/moneypuck/playerData/seasonSummary/2026/regular/${f}.csv`);const t=await r.text();const L=t.split('\n');console.log('MP',f,r.status,L.length,L[0].slice(0,3000));console.log('MPROW',f,L[1]?.slice(0,600))}
const sb=await J('https://statsapi.mlb.com/api/v1/stats?stats=sabermetrics&group=hitting&season=2026&teamId=143&playerPool=all&limit=2');
console.log('SABH',JSON.stringify(sb.stats?.[0]?.splits?.[0]).slice(0,900));
const sp=await J('https://statsapi.mlb.com/api/v1/stats?stats=sabermetrics&group=pitching&season=2026&teamId=143&playerPool=all&limit=1');
console.log('SABP',JSON.stringify(sp.stats?.[0]?.splits?.[0]).slice(0,900));
const ts=await J('https://statsapi.mlb.com/api/v1/teams/stats?stats=sabermetrics&group=hitting&season=2026&sportId=1');
console.log('TSAB',JSON.stringify(ts.stats?.[0]?.splits?.[0]).slice(0,700));
const ts2=await J('https://statsapi.mlb.com/api/v1/teams/stats?stats=sabermetrics&group=pitching&season=2026&sportId=1');
console.log('TSABP',JSON.stringify(ts2.stats?.[0]?.splits?.[0]).slice(0,700));
const ah=await J('https://statsapi.mlb.com/api/v1/stats?stats=seasonAdvanced&group=hitting&season=2026&teamId=143&playerPool=all&limit=1');
console.log('ADVH',JSON.stringify(ah.stats?.[0]?.splits?.[0]?.stat).slice(0,900));
