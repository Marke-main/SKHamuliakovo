// Hľadá výsledok známeho zápasu v texte ligovej stránky.
export const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s+/g,' ');
export const toText=html=>norm(html.replace(/<(script|style)[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/&ndash;|&mdash;|&#821[12];/g,'-'));
const key=name=>{const n=norm(name);if(n.includes('hamuliakovo'))return'hamuliakovo';return n.split(/[^a-z]+/).sort((a,b)=>b.length-a.length)[0]};
const ANYDATE=/(?<!\d)\d{1,2}[.-] ?\d{1,2}[.-] ?20\d\d|(?<![\d:])\d{1,2}\. ?\d{1,2}\./g;

export function findScore(text,match,needEnd){
  const[date,time,home,away]=match,[y,mo,d]=date.split('-').map(Number);
  const own=new RegExp(`(?<!\\d)0?${d}[.-] ?0?${mo}(?:[.-] ?${y}|\\.(?! ?20\\d\\d)|(?![\\d.-]))`,'g');
  for(const hit of text.matchAll(own)){
    let win=text.slice(hit.index+hit[0].length,hit.index+400).replace(own,' ');
    const next=[...win.matchAll(ANYDATE)][0];
    if(next)win=win.slice(0,next.index);
    if(time)win=win.split(time).join(' ');
    const h=win.indexOf(key(home)),a=win.indexOf(key(away),h+1);
    if(h<0||a<0)continue;
    if(needEnd){ // Športnet: "Koniec ... 1 2", bez slova Koniec sa zápas ešte hrá
      if(!win.includes('koniec'))continue;
      const s=win.slice(a+key(away).length).match(/(?<![\d.:])(\d{1,2}) (\d{1,2})(?![\d.:])/);
      if(s)return`${s[1]}:${s[2]}`;
    }else{
      const s=win.slice(h).match(/(?<![\d.:-])(\d{1,2}) ?[:-] ?(\d{1,2})(?![\d.:-])/);
      if(s)return`${s[1]}:${s[2]}`;
    }
  }
  return null;
}
