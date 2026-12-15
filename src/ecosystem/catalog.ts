import { pilots } from './pilots';
import { convergence } from './convergence';
import { z } from 'zod';
import { tech } from './tech';
import { industry } from './industry';
import { product } from './product';
import { pillars } from './pillars';

export const sections = {
  technologies:['Technologies','Technologies'], industries:['Industries','Secteurs'],
  products:['Products','Produits'], research:['Research','Recherche'],
  convergence:['Technology intersections','Croisements technologiques'],
  ecosystem:['Ecosystem','Écosystème'],
} as const;
export type Section = keyof typeof sections;
export const groups = Object.keys(sections) as Section[];
export const stages = {
  IDEA:['Idea','Idée'], PROPOSED:['Proposed','Proposition'], RESEARCH_INTEREST:['Research interest','Piste de recherche'],
  ACTIVE_RESEARCH:['Active research','Recherche en cours'], EXPERIMENT:['Experiment','Expérience'],
  PROTOTYPE:['Prototype','Prototype'], MVP:['MVP','MVP'], PRIVATE_BETA:['Private beta','Bêta privée'],
  PUBLIC_BETA:['Public beta','Bêta publique'], COMMERCIALLY_AVAILABLE:['Commercial','Commercialisé'],
  PRODUCTION_VALIDATED:['Production validated','Validé en production'], ON_HOLD:['On hold','En pause'],
  ARCHIVED:['Archived','Archivé'], FREE_TOOL:['Free tool','Outil gratuit'],
} as const;
/** What visitors can use now, what exists as working code, and what is still a question. */
export const stances = {
  do:['What we do','Ce que nous faisons'], build:['What we build','Ce que nous construisons'], explore:['What we explore','Ce que nous explorons'],
} as const;
export type Stance = keyof typeof stances;
const stanceOf: Record<keyof typeof stages,Stance> = {
  FREE_TOOL:'do', COMMERCIALLY_AVAILABLE:'do', PRODUCTION_VALIDATED:'do',
  ACTIVE_RESEARCH:'build', EXPERIMENT:'build', PROTOTYPE:'build', MVP:'build', PRIVATE_BETA:'build', PUBLIC_BETA:'build',
  IDEA:'explore', PROPOSED:'explore', RESEARCH_INTEREST:'explore', ON_HOLD:'explore', ARCHIVED:'explore',
};
export const stance=(e:{maturity:keyof typeof stages}):Stance=>stanceOf[e.maturity];
const text = z.string().trim().min(1);
const localized = z.tuple([text,text]);
export const schema = z.object({
  id:text, group:z.enum(groups), slug:text.regex(/^[a-z0-9-]+$/),
  title:localized, summary:localized, detail:localized, tags:z.string(),
  maturity:z.enum(Object.keys(stages) as (keyof typeof stages)[]),
  links:z.array(text), source:text, lastVerifiedAt:z.iso.date(),
  visibility:z.literal('public'), publicationStatus:z.literal('published'),
  owner:text.optional(), version:z.number().int().positive()
}).strict();

export type Entry = z.infer<typeof schema>;
type Pair = [string,string];
const items:Entry[]=[];
function add(group:Section,slug:string,title:Pair,summary:Pair,detail:Pair,links:string[],maturity:Entry['maturity'],source:string,tags=''){
  items.push(schema.parse({id:group+'/'+slug, group,slug,title,summary,detail,tags,links,maturity,source,
    lastVerifiedAt:'2026-12-12',visibility:'public',publicationStatus:'published',version:1}));
}
const refs = (group:Section,list:string) => list.split(' ').map(slug=>group+'/'+slug);
for(const [slug,en,fr,a,b,lab,labo,q,r,tags] of tech){
  add('technologies',slug,[en,fr],[a,b],[q,r],['research/'+slug],slug==='ai'?'PROTOTYPE':'RESEARCH_INTEREST',slug==='ai'?'/ai-concierge':'/company/vision',tags);
  add('research',slug,[lab,labo],[q,r],[a,b],['technologies/'+slug,'ecosystem/labs'],'RESEARCH_INTEREST','/company/vision');
}
add('research','voice',['Voice intelligence','Intelligence vocale'],
  ['Can callers correct a transcription before a request is routed?','Les appelants peuvent-ils corriger une transcription avant le transfert ?'],
  ['Compare confirmation prompts with a transcript-only review and count routing mistakes using consented recordings.','Comparer la confirmation orale à la lecture de la transcription et compter les erreurs sur des enregistrements autorisés.'],
  ['technologies/language','products/voice-agent','ecosystem/labs'],'RESEARCH_INTEREST','/company/vision');
for(const [slug,en,fr,a,b,x,y,topics,local,ici] of industry){
  add('industries',slug,[en,fr],[a+'.',b+'.'],
    ['In Madagascar, work with '+local+' to '+x+'.','À Madagascar, travailler avec les '+ici+' pour '+y+'.'],
    [...refs('technologies',topics),...refs('research',topics)],'PROPOSED','/industries');
}
for(const [slug,name,a,b,topics,sectors,stage='PROPOSED'] of product){
  const free = stage==='FREE_TOOL';
  const source = free?'/tools/'+slug:slug==='concierge'?'/ai-concierge':slug==='central-brain'?'/ecosystem/infrastructure':'/ecosystem/products';
  add('products',slug,[name,name],[a,b],
    free?['Try the tool with estimates. Results depend on your inputs.','Essayez avec des estimations. Les résultats dépendent de vos données.']:
    slug==='central-brain'?['The website includes an optional integration. Products retain permissions and control of external actions.','Le site prévoit une intégration facultative. Chaque produit garde ses autorisations et la maîtrise des actions externes.']:
    slug==='concierge'?['The public guide matches questions to this catalog. It cannot execute tasks.','Le guide recherche les questions dans ce catalogue. Il ne peut exécuter aucune tâche.']:
    pilots[slug],
    [...refs('technologies',topics),...refs('industries',sectors),'ecosystem/products'],stage,source);
}
for(const [slug,name,a,b,topic] of pillars){
  add('ecosystem',slug,['Jabady '+name,'Jabady '+name],[a,b],
    ['Part of the proposed operating model. Start by agreeing on a decision and the evidence needed to make it.','Axe du modèle proposé. Définir une décision et les éléments nécessaires pour la prendre.'],
    refs('technologies',topic),'PROPOSED',slug==='consulting'?'/offers':'/company');
}
for(const [slug,domains,sector,en,fr,a,b] of convergence){
  const links=[...refs('technologies',domains),...refs('industries',sector),...refs('research',domains)];
  const pair=items.filter(x=>links.slice(0,2).includes(x.id));
  add('convergence',slug,[en,fr],[a,b],[pair.map(x=>x.title[0]).join(' + '),pair.map(x=>x.title[1]).join(' + ')],links,'IDEA','/technologies',domains);
}
export function validate(entries:Entry[]){
  const ids=new Set(entries.map(e=>e.id));
  if(ids.size!==entries.length) throw Error('Duplicate catalog ID');
  for(const e of entries){
    schema.parse(e);
    if(e.id!==e.group+'/'+e.slug || e.links.some(id=>!ids.has(id))) throw Error('Invalid relation for '+e.id);
  }
  return entries;
}
export const catalog=validate(items);
export const related=(e:Entry)=>catalog.filter(x=>x.links.includes(e.id)||e.links.includes(x.id));
export const pathFor=(id:string,fr:boolean)=> (fr?'/fr':'')+(id?'/'+id:fr?'':'/');
export const paths=['','explore','ai-concierge',...groups,...catalog.map(e=>e.id)];
export const routes=paths.flatMap(id=>[pathFor(id,false),pathFor(id,true)]);
