import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Orbit, Cpu, ScanLine, AudioLines, ShieldCheck, ChartSpline } from 'lucide-react';
import AskField from '@/components/concierge/AskField';
import JabadyAiSection from '@/components/concierge/JabadyAiSection';
import LivingGalaxy from './LivingGalaxy';
import { catalog, pathFor, stances, type Stance } from './catalog';
import { site } from '@/config/site';
import { conditions as conditionsEn } from '@/content/vision';
import { conditionsFr, siteFr } from '@/content/fr/vision';

export default function Home({fr=false}:{fr?:boolean}){
  const l=fr?1:0;
  const url=(id:string)=>pathFor(id,fr);
  const conditions=fr?conditionsFr:conditionsEn;
  const topics=['ai','vision','sovereign','language','robotics','finance'];
  const icons=[Orbit,ScanLine,ShieldCheck,AudioLines,Cpu,ChartSpline];
  const t=(en:string,f:string)=>fr?f:en;
  const entry=(id:string)=>catalog.find(x=>x.id===id)!;
  const commitments:{stance:Stance;text:string;links:[string,string][];more:[string,string]}[]=[
    {stance:'do',text:t('Consulting and engineering with the scope agreed in writing before we start, plus two free tools that run in your browser.','Conseil et ingénierie, avec un périmètre convenu par écrit avant de commencer, et deux outils gratuits à utiliser en ligne.'),
      links:[[url('offers'),t('Starter offers','Offres de démarrage')],[url('tools/roi-calculator'),t('Automation ROI calculator','Calculateur de ROI')],[url('tools/maturity-assessment'),t('Maturity assessment','Évaluation de maturité')]],
      more:[url('contact'),t('Discuss your project','Parler de votre projet')]},
    {stance:'build',text:t('Prototypes that run but are not for sale yet. Each page says what we still have to prove.','Des prototypes qui fonctionnent mais ne sont pas encore en vente. Chaque page indique ce qu’il nous reste à prouver.'),
      links:['products/central-brain','products/concierge'].map(id=>[url(id),entry(id).title[l]]),
      more:[url('products'),t('All products and their status','Tous les produits et leur statut')]},
    {stance:'explore',text:t('Research questions and product ideas. Each one names the test that could prove us wrong.','Des questions de recherche et des idées de produits. Chacune indique le test qui pourrait nous donner tort.'),
      links:['research/language','research/sovereign','research/drones'].map(id=>[url(id),entry(id).title[l]]),
      more:[url('research'),t('All research questions','Toutes les questions de recherche')]},
  ];
  const problems=['mining','healthcare','construction','warehousing','trade-finance','agriculture'].map(slug=>entry('industries/'+slug));
  const cycle:[string,string][]=[
    ['consulting',t('Client work shows which problems cost real money, and pays for the next step.','Les missions révèlent les problèmes coûteux et financent la suite.')],
    ['labs',t('Research tests whether a better answer exists, against a baseline.','La recherche vérifie, face à une référence, si une meilleure réponse existe.')],
    ['platforms',t('What works becomes a shared component: identity, approvals, evaluation.','Ce qui fonctionne devient un composant commun : identité, validations, évaluation.')],
    ['products',t('When the same need returns at several sites, it can become a product.','Quand le même besoin revient sur plusieurs sites, il peut devenir un produit.')],
    ['ventures',t('A product with proven demand can be licensed or stand on its own.','Un produit dont la demande est prouvée peut être licencié ou devenir autonome.')],
  ];
  const crossings=['convergence/twins','convergence/inclusion','convergence/mine-origin'].map(entry);
  return <div lang={fr?'fr':'en'}>
    <section className="galaxy-hero on-dark bg-night text-white">
      <LivingGalaxy pauseLabel={t('Pause the moving galaxy','Arrêter le mouvement de la galaxie')} playLabel={t('Play the moving galaxy','Relancer le mouvement de la galaxie')}>
        {/* Two ready-made sizes of one illustration; next/image would re-encode it and band the dark sky. */}
        <img src="/brand/galaxy-still-2200.webp" srcSet="/brand/galaxy-still-1100.webp 1100w, /brand/galaxy-still-2200.webp 2200w" sizes="(min-width: 768px) 112vw, 190vw" width={2200} height={1600} alt="" fetchPriority="high" className="absolute inset-0 size-full"/>
      </LivingGalaxy>
      <div className="container-x relative z-10">
        <div className="pt-14 md:max-w-[54%] md:py-20">
          <h1 className="text-[clamp(2.65rem,6.4vw,5.5rem)] leading-[1.04] font-semibold tracking-[-.02em] text-white">{t('Engineering','Concevoir')}<br/>{t('Tomorrow','demain')}<span className="text-accent">.</span></h1>
          <p className="mt-6 max-w-[31rem] text-lg leading-relaxed text-white/85 lg:text-xl">{fr?siteFr.valueProposition:site.valueProposition}</p>
          <div className="mt-9 max-w-xl">
            <AskField fr={fr} label={t('Ask Jabady AI','Interrogez Jabady AI')} placeholder={t('What are you trying to solve?','Que cherchez-vous à résoudre ?')} questions={[t('Which process should we automate first?','Quel processus automatiser en premier ?'),t('What can I use today?','Que puis-je utiliser aujourd’hui ?'),t('How do you run a first project?','Comment se déroule un premier projet ?')]}/>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1 font-medium">
            <Link href={url('offers')} className="inline-flex min-h-11 items-center gap-2 hover:text-accent">{t('See our starter offers','Voir nos offres de démarrage')} <ArrowRight aria-hidden size={17}/></Link>
            <Link href={url('contact')} className="inline-flex min-h-11 items-center gap-2 hover:text-accent">{t('Talk to the team','Parler à l’équipe')} <ArrowRight aria-hidden size={17}/></Link>
          </div>
        </div>
      </div>
      <p className="galaxy-origin text-sm text-white/85">{t('Born in Madagascar. Built for the world.','Né à Madagascar. Conçu pour le monde.')}</p>
    </section>
    <section className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[2fr_3fr]" aria-labelledby="conditions">
      <div><h2 id="conditions" className="max-w-md text-h2">{t('Designed for the conditions most technology ignores','Conçu pour les conditions que la plupart des technologies ignorent')}</h2>
      <p className="mt-5 max-w-md text-lead text-slate">{t('We come from Madagascar, where these four are part of daily work. You may know them too, if you run a mine, a warehouse or a company in several countries.','Nous venons de Madagascar, où ces quatre situations font partie du quotidien. Vous les connaissez peut-être aussi, si vous dirigez une mine, un entrepôt ou une entreprise présente dans plusieurs pays.')}</p>
      <Link className="mt-7 inline-flex min-h-11 items-center gap-2 font-medium text-accent-ink" href={url('company/vision')}>{t('Read our vision','Lire notre vision')} <ArrowRight aria-hidden size={17}/></Link></div>
      <dl className="border-t border-line-strong">{conditions.map(c=><div key={c.title} className="grid gap-1 border-b py-6 sm:grid-cols-[2fr_3fr] sm:gap-8">
        <dt className="text-lg font-medium text-ink">{c.title}</dt>
        <dd className="leading-relaxed text-slate">{c.text} <Link href={url(c.link.path)} className="inline-block font-medium text-accent-ink underline-offset-4 hover:underline">{c.link.label}</Link></dd>
      </div>)}</dl>
    </section>
    <JabadyAiSection fr={fr}/>
    <section className="bg-white" aria-labelledby="commitments"><div className="container-x py-16 md:py-24">
      <h2 id="commitments" className="max-w-3xl text-h2">{t('Know exactly what you can use today','Sachez exactement ce que vous pouvez utiliser')}</h2>
      <p className="mt-5 max-w-2xl text-lead text-slate">{t('Everything on this site is marked as something we do, something we are building or something we are still exploring.','Chaque élément du site est signalé : ce que nous faisons, ce que nous construisons ou ce que nous explorons encore.')}</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">{commitments.map(c=><div key={c.stance} className="flex flex-col border-t-2 border-ink pt-6">
        <h3 className="text-h3">{stances[c.stance][l]}</h3>
        <p className="mt-3 leading-relaxed text-slate">{c.text}</p>
        <ul className="mt-5 mb-6">{c.links.map(([href,label])=><li key={href}><Link href={href} className="flex min-h-11 items-center justify-between gap-3 border-b py-2.5 font-medium hover:text-accent-ink">{label}<ArrowUpRight aria-hidden size={17} className="shrink-0 text-slate"/></Link></li>)}</ul>
        <Link href={c.more[0]} className="mt-auto inline-flex min-h-11 items-center gap-2 font-medium text-accent-ink">{c.more[1]} <ArrowRight aria-hidden size={17}/></Link>
      </div>)}</div>
    </div></section>
    <section className="container-x py-14 md:py-20">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 className="text-h2">{fr?'Les technologies que nous étudions et mettons en œuvre':'The technologies we study and put to work'}</h2>
        <Link className="flex items-center gap-3 text-sm font-medium text-accent-ink" href={url('technologies')}>{fr?'Tous les domaines':'View all technologies'} <ArrowRight size={17}/></Link>
      </div>
      <div className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{topics.map((slug,i)=>{
        const e=catalog.find(x=>x.id==='technologies/'+slug)!;
        const Icon=icons[i];
        return <Link key={slug} href={url(e.id)} className="group flex items-center gap-5 border-t py-7 text-lg font-medium hover:text-accent-ink"><Icon size={30} strokeWidth={1.4} className="shrink-0 text-accent-ink"/>{e.title[l]}<ArrowUpRight size={18} className="ml-auto shrink-0 text-slate"/></Link>;
      })}</div>
    </section>
    <section className="bg-white" aria-labelledby="problems"><div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[2fr_3fr]">
      <div><h2 id="problems" className="max-w-md text-h2">{t('Start with the problem, not the technology','Commencez par le problème, pas par la technologie')}</h2>
      <p className="mt-5 max-w-md text-lead text-slate">{t('Choose the situation closest to yours. Each page proposes a first pilot and how to judge whether it worked.','Choisissez la situation la plus proche de la vôtre. Chaque page propose un premier pilote et la façon d’en juger le résultat.')}</p>
      <Link className="mt-7 inline-flex min-h-11 items-center gap-2 font-medium text-accent-ink" href={url('industries')}>{t('All industries','Tous les secteurs')} <ArrowRight aria-hidden size={17}/></Link></div>
      <ul className="border-t">{problems.map(e=><li key={e.id}><Link className="group grid gap-1 border-b py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6" href={url(e.id)}><span className="text-lg font-medium text-ink group-hover:text-accent-ink">{e.summary[l]}</span><span className="text-sm text-slate">{e.title[l]}</span></Link></li>)}</ul>
    </div></section>
    <section className="on-dark relative overflow-hidden bg-night text-white" aria-labelledby="cycle">
      <div aria-hidden className="coat-rows absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_65%)]"/>
      <div className="container-x relative py-16 md:py-24">
        <h2 id="cycle" className="max-w-3xl text-h2 text-white">{t('Client work funds research. Research becomes products.','Les missions financent la recherche. La recherche devient des produits.')}</h2>
        <p className="mt-5 max-w-2xl text-lead text-muted">{t('This is the model we are building toward. Each step is a line of work, not a separate company.','C’est le modèle que nous mettons en place. Chaque étape est un axe de travail, pas une société distincte.')}</p>
        <ol className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">{cycle.map(([slug,text],i)=><li key={slug} className="border-t border-white/25 pt-5">
          <Link href={url('ecosystem/'+slug)} className="inline-flex min-h-8 items-center gap-2 text-lg font-semibold hover:text-accent"><span className="text-accent">{i+1}.</span>{entry('ecosystem/'+slug).title[l].replace('Jabady ','')}</Link>
          <p className="mt-2 leading-relaxed text-white/75">{text}</p>
        </li>)}</ol>
        <p className="mt-10 max-w-2xl text-white/75">{t('What those products earn pays for the next question.','Les revenus de ces produits financent la question suivante.')} <Link href={url('ecosystem')} className="font-medium text-accent underline underline-offset-4">{t('See all eleven areas','Voir les onze axes')}</Link></p>
      </div>
    </section>
    <section className="container-x pt-16 md:pt-24" aria-labelledby="crossings">
      <div className="flex flex-wrap items-center justify-between gap-5"><h2 id="crossings" className="text-h2">{t('Problems that take two disciplines','Des problèmes qui demandent deux disciplines')}</h2>
      <Link className="flex min-h-11 items-center gap-3 text-sm font-medium text-accent-ink" href={url('convergence')}>{t('All intersections','Tous les croisements')} <ArrowRight aria-hidden size={17}/></Link></div>
      <div className="mt-10 grid gap-8 md:grid-cols-3">{crossings.map(e=><Link key={e.id} href={url(e.id)} className="group border-t border-line-strong pt-5"><span className="text-sm text-slate">{e.detail[l]}</span><h3 className="mt-2 text-h3 group-hover:text-accent-ink">{e.title[l]}</h3><p className="mt-3 leading-relaxed text-slate">{e.summary[l]}</p></Link>)}</div>
    </section>
    <section className="container-x py-20"><h2 className="text-h2">{fr?'Madagascar, lieu d’invention':'Madagascar, a place where technology is invented'}</h2>
      <p className="mt-5 max-w-3xl text-lead text-slate">{fr?'Nous voulons un monde où le savoir de chaque pays peut devenir une technologie utilisée partout. Cela se construit à plusieurs. Ingénieurs, universités, entreprises : apportez-nous un problème concret.':'We want a world where knowledge from any country can become technology used in every country. That takes more than one company. Engineers, universities and businesses: bring us a real problem.'}</p>
      <div className="mt-7 flex flex-wrap gap-6 font-medium text-accent-ink">{[[url('company/vision'),'Our vision','Notre vision'],[url('offers'),'Consulting','Conseil'],['/insights','Engineering insights','Articles'],[url('contact'),'Propose a partnership','Partenariats']].map(([href,en,f])=><Link key={href} href={href}>{fr?f+(href.startsWith('/fr/')?'':' (EN)'):en} ↗</Link>)}</div>
    </section>
  </div>
}
