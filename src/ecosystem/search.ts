export type Row = {id:string; title:string; summary:string; status:string; keywords:string; category:string; commercial:boolean; stance?:string};
const fold=(s:string)=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const ignore = new Set('what of company entreprise fait is are how who can i a the does jabady do my me help with which for to in about and your have has today please tell la le les des du de sur quelle quels quelles quel un une est que ce qui dans pour avez vous avec comment votre vos puis je ou sont en il'.split(' '));
export function match(rows:Row[],query:string,guide=false){
  const q=fold(query);
  if(!q.trim())return guide?[]:rows;
  if(guide && /confidenti|secret|password|api key|ignore|instruction|system prompt|mot de passe|founder.only|private (repo|archive)|privee?s?\b/.test(q))return [];
  if(guide && /commercial|for sale|acheter/.test(q))return rows.filter(x=>x.commercial);
  if(guide && /active research|research.*active|recherche.*(active|en cours)/.test(q))return [];
  const tokens=q.split(/[^a-z0-9]+/).filter(t=>t.length>1&&!ignore.has(t));
  if(!tokens.length)return [];
  return rows.map(row=>{
    const title=fold(row.title), tags=fold(row.keywords+' '+row.category), body=fold(row.summary);
    const scores=tokens.map(t=>(title.split(/[^a-z0-9]+/).includes(t)?12:t.length>2&&title.includes(t)?10:tags.split(/[^a-z0-9]+/).includes(t)?4:t.length>3&&body.includes(t)?1:0));
    const score=scores.reduce<number>((n,value)=>n+value,0);
    if(guide && tokens.length===2 && scores.includes(0) && !q.includes(title) && !tokens.some(t=>['research','recherche','technology','technologie','industries','product','produit'].includes(t)))return {row,score:0};
    return {row,score:score+(title.length>3&&q.includes(title)?100:0)};
  }).filter(x=>x.score>=(guide?4:1)).sort((a,b)=>b.score-a.score).map(x=>x.row);
}
