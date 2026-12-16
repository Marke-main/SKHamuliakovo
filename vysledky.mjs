import '../../web/data.js';
import {toText,findScore} from '../parse.js';

const S='https://sportnet.sme.sk/futbalnet/k/sk-hamuliakovo/tim/';
// [adresa, či sa vyžaduje slovo "Koniec"]. U10 a U8 sa nedopĺňajú, mládež tam výsledky nezverejňuje.
const SOURCES={
  a:[['https://www.obechamuliakovo.sk/futbal/detail/73',false],[S+'dospeli-m-a/vysledky/',true]],
  u15:[[S+'u15-m-a/vysledky/',true]],
  vz:[['https://bvl.sk/vysledky/zeny',false]],
  vm:[['https://slovakvolley.sk/levels/865/964',false]],
  fl:[['https://legendarnaliga.sk/zapasy/',false]],
};

export default async()=>{
  const out={},log=[];
  await Promise.all(Object.entries(SOURCES).map(async([team,sources])=>{
    // len zápasy bez výsledku, ktoré sa začali aspoň pred 3 hodinami
    const due=globalThis.TEAMS[team].matches.filter(m=>!m[4]&&Date.parse(`${m[0]}T${m[1]||'12:00'}:00+01:00`)+3*36e5<Date.now());
    for(const[url,needEnd]of sources){
      const open=due.filter(m=>!out[team+'|'+m[0]]);
      if(!open.length)break;
      try{
        const r=await fetch(url,{signal:AbortSignal.timeout(7000),headers:{'user-agent':'SKHamuliakovo-web/1.0'}});
        if(!r.ok)throw new Error('HTTP '+r.status);
        const text=toText(await r.text());
        for(const m of open){const s=findScore(text,m,needEnd);if(s)out[team+'|'+m[0]]=s}
      }catch(e){log.push(url+' '+e.message)}
    }
  }));
  if(log.length)console.warn(log.join('\n'));
  return Response.json(out,{headers:{'Cache-Control':'public, max-age=300','Netlify-CDN-Cache-Control':'public, s-maxage=1800, stale-while-revalidate=86400'}});
};
export const config={path:'/api/vysledky'};
