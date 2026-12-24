import Link from 'next/link';
import { catalog,groups,pathFor,sections,stages,stance,stances,related,type Entry,type Section } from './catalog';
import Explorer from './Explorer';
import ConciergePage from './ConciergePage';
import type { ModeId } from '@/concierge/modes';
import JsonLd from '@/components/site/JsonLd';
import { absoluteUrl } from '@/config/site';
import { solutions } from '@/content/solutions';
import { isBilingualPage } from '@/lib/locale-pages';

/** What a visitor of each collection most likely wants from the Concierge. */
const topicMode:Record<Section,ModeId>={technologies:'opportunities',products:'products',research:'research',industries:'solve',convergence:'build',ecosystem:'explore'};

function row(e:Entry,l:number){
  return {id:e.id,title:e.title[l],category:sections[e.group][l],summary:e.summary[l],status:stages[e.maturity][l],
    keywords:e.tags+' '+e.slug,commercial:e.maturity==='COMMERCIALLY_AVAILABLE',stance:stances[stance(e)][l]};
}

export default function Directory({id,fr=false}:{id:string;fr?:boolean}){
  const l=fr?1:0;
  const t=(a:string,b:string)=>fr?b:a;
  const url=(key:string)=>pathFor(key,fr);
  const entry=catalog.find(x=>x.id===id);
  const group=entry?.group??groups.find(x=>x===id);
  const title=entry?.title[l]??(group?sections[group][l]:t('Explore Jabady','Explorer Jabady'));
  const copy:Record<Section,string>={
    convergence:t('See how two disciplines could address one problem. Each proposal includes a test and a reason to question the result.','Deux disciplines face à un problème. Chaque proposition comprend un test et une limite à examiner.'),
    technologies:t('Explore the engineering questions behind each field and follow the connections to industry.','Explorez les questions techniques de chaque domaine et leurs liens avec l’industrie.'),
    products:t('Try the free tools or explore product proposals. A prototype does not imply a commercial release.','Essayez les outils gratuits ou consultez les propositions. Un prototype ne garantit aucune disponibilité commerciale.'),
    research:t('Jabady Labs brings together proposed experiments. These questions are open for collaboration.','Jabady Labs rassemble des propositions d’expériences. Ces questions sont ouvertes à la collaboration.'),
    ecosystem:t('Eleven strategic directions connect consulting, engineering and research in Madagascar. These include proposed initiatives.','Onze axes stratégiques relient conseil, ingénierie et recherche à Madagascar. Plusieurs restent à l’état de projets.'),
    industries:t('Start with a costly problem and a way to test a solution. These are possible applications, not client projects.','Partir d’un problème coûteux et tester une solution. Ces applications sont envisagées sans référence à des clients.')
  };
  const intro=entry?.summary[l]??(group?copy[group]:t('Search across technologies, industry problems, products and research questions.','Recherchez des technologies, problèmes métiers, produits et questions de recherche.'));
  const rows=catalog.filter(x=>!group||x.group===group).map(e=>row(e,l));
  if(id==='ai-concierge')return <ConciergePage rows={rows} fr={fr}/>;
  const crumbs=[{name:t('Home','Accueil'),id:''},...(entry?[{name:sections[entry.group][l],id:entry.group}]:[]),{name:title,id}];
  const asking=new URLSearchParams({...(group?{mode:topicMode[group]}:{}),...(entry?{topic:title}:{})}).toString();
  return <div lang={fr?'fr':'en'}>
    <JsonLd data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:absoluteUrl(url(c.id))}))}}/>
    <div className="on-dark bg-night text-white"><div className="container-x py-14 md:py-20">
      <nav className="mb-6 flex flex-wrap gap-3 text-sm text-accent" aria-label={t('Breadcrumb','Fil d’Ariane')}>{crumbs.slice(0,-1).map(c=><Link key={c.id} href={url(c.id)}>{c.name} /</Link>)}{entry&&<span className="text-white">{stances[stance(entry)][l]} · {stages[entry.maturity][l]}</span>}</nav>
      <h1 className="max-w-4xl text-h1 text-white [overflow-wrap:anywhere]">{title}</h1><p className="mt-5 max-w-2xl text-lead text-white/80">{intro}</p>
    </div></div>
    <div className="container-x py-10 lg:py-14">
      {entry?<Profile e={entry} fr={fr}/>:<>
        <nav className="flex flex-wrap gap-5 text-accent-ink" aria-label={t('Collections','Collections')}>{['explore',...groups].map(k=><Link key={k} className={k===id?'font-bold underline':''} href={url(k)}>{k==='explore'?t('All','Tout'):sections[k as Section][l]}</Link>)}</nav>
        <Explorer key={id} rows={rows} fr={fr}/>
      </>}
      <div className="mt-10 flex flex-wrap gap-5 border-t pt-8 font-medium text-accent-ink">
        <Link href={url('ai-concierge')+(asking?'?'+asking:'')}>{entry?t('Ask Jabady AI about this','Interroger Jabady AI à ce sujet'):t('Ask Jabady AI','Interroger Jabady AI')} ↗</Link>
        <Link href={fr?'/fr/contact':'/contact'}>{t('Discuss a project or partnership','Proposer un projet ou partenariat')} ↗</Link>
      </div>
    </div>
  </div>;
}

function Profile({e,fr}:{e:Entry;fr:boolean}){
  const l=fr?1:0;
  const t=(a:string,b:string)=>fr?b:a;
  const links=related(e);
  const sector=e.group==='industries';
  const lab=e.group==='research';
  const subject=e.group==='technologies'?e.slug:e.links[0].split('/')[1];
  const risk=['finance','digital-assets'].includes(subject)||['banking','insurance','financial-services','trade-finance'].includes(e.slug)?
    t('Use synthetic records and require financial compliance review. No funds move.','Utiliser des données fictives et prévoir une revue de conformité financière. Aucun transfert de fonds.'):
    ['biology','geospatial','drones'].includes(subject)||['healthcare','aerospace','biodiversity','agriculture','conservation'].includes(e.slug)?
    t('Confirm consent, local permits, data rights and benefit sharing. Keep sensitive sites private. No clinical use or flight is authorized.','Vérifier consentement, permis locaux, droits et partage des bénéfices. Protéger les sites sensibles. Aucun usage clinique ni vol autorisé.'):
    t('Limit data access, log corrections and keep final decisions with a qualified person.','Limiter les accès, consigner les corrections et confier les décisions à une personne qualifiée.');
  const solution=solutions.find(x=>x.slug===({ai:'enterprise-data-knowledge-intelligence',agents:'enterprise-workflow-intelligence',vision:'enterprise-workflow-intelligence',language:'customer-experience-intelligence',computing:'enterprise-systems-modernization'} as Record<string,string>)[subject])??solutions.find(x=>x.slug==='predictive-decision-intelligence');
  return <article className="grid items-start gap-12 lg:grid-cols-[1.5fr_1fr]">
    <div className="space-y-5 text-lg leading-relaxed text-slate">
      <h2 className="text-h3">{sector?t('A possible pilot','Un pilote possible'):lab?t('Research motivation','Motivation'):e.group==='technologies'?t('An open question','Une question ouverte'):t('Scope','Périmètre')}</h2>
      <p>{e.detail[l]}</p>
      {e.group==="convergence"&&<p>{t("Feasibility depends on a partner providing a representative sample and a comparison process. Consider a paid pilot only if the improvement covers review and integration costs.","La faisabilité dépend d’un partenaire, d’un échantillon représentatif et d’une référence. Envisager un pilote payant si le gain couvre la revue et l’intégration.")}</p>}
      {e.tags&&<p className="font-mono text-sm text-accent-ink">{e.tags}</p>}
      {sector&&<p>{t('Before expanding internationally, repeat the test at a second site with different costs, connectivity and local rules. Compare the change against the current process.','Avant toute extension internationale, répéter le test sur un second site avec des coûts, une connexion et des règles différents. Comparer au processus actuel.')}</p>}
      {lab&&<p>{t('Proposed method · Agree on the comparison and error metric in advance. Reserve an independent test sample, log versions and costs, and invite a second team to reproduce failures. No dataset, result or publication is claimed.','Méthode proposée · Définir la référence et la mesure d’erreur. Réserver un échantillon indépendant, consigner versions et coûts, puis inviter une seconde équipe à reproduire les échecs. Aucun jeu de données, résultat ou article annoncé.')}</p>}
      <h2 className="pt-4 text-h3">{t('Evidence and limits','Éléments et limites')}</h2>
      <p>{e.maturity==='FREE_TOOL'?t('Free browser tool.','Outil gratuit en ligne.'):e.maturity==='PROTOTYPE'?t('Prototype evidence is limited to the Jabady website and its Concierge integration.','Le prototype concerne uniquement le site Jabady et son intégration au Concierge.'):t('This is a direction for discussion. We have no verified commercial release or customer result to report here.','Cette orientation est ouverte à la discussion. Aucune commercialisation ni résultat client vérifié à signaler ici.')}</p>
      <p>{risk}</p>
      <p className="text-sm">{t('Entry reviewed','Fiche revue')} · {new Intl.DateTimeFormat(fr?'fr':'en',{dateStyle:'long',timeZone:'UTC'}).format(new Date(e.lastVerifiedAt))}</p>
      <div className="flex flex-wrap gap-5 text-base font-medium text-accent-ink">
        <Link href={fr&&['/ai-concierge','/industries','/technologies','/ecosystem/infrastructure','/ecosystem/products'].includes(e.source)||fr&&isBilingualPage(e.source)?'/fr'+e.source:e.source}>{e.maturity==='FREE_TOOL'?t('Use tool','Utiliser l’outil'):t('View context','Voir le contexte')} ↗</Link>
        {sector&&solution&&<Link href={(fr?'/fr':'')+'/solutions/'+solution.slug}>{t('Solution approach','Notre approche')} ↗</Link>}
        <Link href="/insights">{t('Engineering notes','Articles (EN)')} ↗</Link>
      </div>
    </div>
    <div className="border-t border-line-strong">{groups.map(g=>{
      const entries=links.filter(x=>x.group===g);
      return entries.length?<details key={g} open={entries.length<=6} className="border-b py-4"><summary className="cursor-pointer font-medium">{sections[g][l]} ({entries.length})</summary>{entries.map(x=><Link prefetch={false} key={x.id} className="block py-2 text-accent-ink hover:underline" href={pathFor(x.id,fr)}>{x.title[l]}</Link>)}</details>:null;
    })}</div>
  </article>;
}
