import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Orbit, Cpu, ScanLine, AudioLines, ShieldCheck, ChartSpline, MessagesSquare } from 'lucide-react';
import GalaxyStars from './GalaxyStars';
import { catalog, pathFor, stances, type Stance } from './catalog';

export default function Home({fr=false}:{fr?:boolean}){
  const l=fr?1:0;
  const url=(id:string)=>pathFor(id,fr);
  const topics=['ai','vision','sovereign','language','robotics','finance'];
  const icons=[Orbit,ScanLine,ShieldCheck,AudioLines,Cpu,ChartSpline];
  const t=(en:string,f:string)=>fr?f:en;
  const entry=(id:string)=>catalog.find(x=>x.id===id)!;
  const commitments:{stance:Stance;text:string;links:[string,string][];more:[string,string]}[]=[
    {stance:'do',text:t('Fixed-scope consulting and engineering, agreed in writing before work starts, and two free tools you can run in the browser.','Conseil et ingénierie à périmètre fixe, convenus par écrit avant de commencer, et deux outils gratuits utilisables en ligne.'),
      links:[[url('offers'),t('Starter offers','Offres de démarrage')],[url('tools/roi-calculator'),t('Automation ROI calculator','Calculateur de ROI')],[url('tools/maturity-assessment'),t('Maturity assessment','Évaluation de maturité')]],
      more:[url('contact'),t('Discuss your project','Parler de votre projet')]},
    {stance:'build',text:t('Prototypes with working code. They are not for sale, and each page says what is still unproven.','Des prototypes dont le code fonctionne. Ils ne sont pas en vente et chaque page précise ce qui reste à prouver.'),
      links:['products/central-brain','products/concierge'].map(id=>[url(id),entry(id).title[l]]),
      more:[url('products'),t('All products and their status','Tous les produits et leur statut')]},
    {stance:'explore',text:t('Research questions and product proposals. Each one names the test that would prove it wrong.','Questions de recherche et propositions de produits. Chacune indique le test qui pourrait l’invalider.'),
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
      <GalaxyStars pauseLabel={t('Pause the moving stars','Arrêter le mouvement des étoiles')} playLabel={t('Play the moving stars','Relancer le mouvement des étoiles')}>
        {/* Two ready-made sizes of one illustration; next/image would re-encode it and band the dark sky. */}
        <img src="/brand/galaxy-2200.webp" srcSet="/brand/galaxy-1100.webp 1100w, /brand/galaxy-2200.webp 2200w" sizes="(min-width: 768px) 112vw, 190vw" width={2200} height={1600} alt="" fetchPriority="high" className="absolute inset-0 size-full"/>
      </GalaxyStars>
      <div className="container-x relative z-10">
        <div className="pt-14 md:max-w-[54%] md:py-20">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[.16em] text-accent"><span className="h-px w-9 bg-accent"/>JABADY TECHNOLOGY</div>
          <h1 className="mt-6 text-[clamp(2.65rem,7vw,6rem)] leading-[1.04] font-semibold tracking-[-.02em] text-white">{fr?'Concevoir':'Engineering'}<br/>{fr?'demain':'Tomorrow'}<span className="text-accent">.</span></h1>
          <p className="mt-7 max-w-[29rem] text-lg leading-relaxed text-muted lg:text-xl">{fr?'À la croisée de l’ingénierie, de la recherche et du logiciel, nous développons des outils pour les entreprises et l’industrie.':'We bring engineering, research and software together to build tools for industry and enterprise.'}</p>
          <div className="mt-9 flex flex-wrap gap-3 text-sm font-medium">
            <Link href={url('explore')} className="flex min-h-12 items-center gap-4 rounded-md bg-accent px-5 text-ink hover:bg-white">{fr?'Explorer l’écosystème':'Explore our ecosystem'} <ArrowRight size={18}/></Link>
            <Link href={url('contact')} className="flex min-h-12 items-center gap-3 rounded-md border border-white/40 px-5 hover:border-accent">{fr?'Collaborer':'Build with us'} <ArrowUpRight size={17}/></Link>
          </div>
          <Link href={url('concierge')} className="mt-6 inline-flex items-center gap-2 text-sm text-white/85 hover:text-accent"><MessagesSquare size={17} className="text-accent"/>{fr?'Interroger Jabady AI':'Ask Jabady AI'}</Link>
        </div>
      </div>
      <p className="galaxy-origin text-sm text-white/85">{t('Born in Madagascar. Built for the world.','Né à Madagascar. Conçu pour le monde.')}</p>
    </section>
    <section className="bg-white" aria-labelledby="commitments"><div className="container-x py-16 md:py-24">
      <h2 id="commitments" className="max-w-3xl text-h2">{t('Many failures start between disciplines. We work there.','Beaucoup d’échecs naissent entre les disciplines. C’est là que nous travaillons.')}</h2>
      <p className="mt-5 max-w-2xl text-lead text-slate">{t('We say plainly which of our work you can use today, which is being built and which is still a question.','Nous distinguons clairement ce que vous pouvez utiliser, ce que nous construisons et ce qui reste une question.')}</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">{commitments.map(c=><div key={c.stance} className="flex flex-col border-t-2 border-ink pt-6">
        <h3 className="text-h3">{stances[c.stance][l]}</h3>
        <p className="mt-3 leading-relaxed text-slate">{c.text}</p>
        <ul className="mt-5 mb-6">{c.links.map(([href,label])=><li key={href}><Link href={href} className="flex min-h-11 items-center justify-between gap-3 border-b py-2.5 font-medium hover:text-accent-ink">{label}<ArrowUpRight aria-hidden size={17} className="shrink-0 text-slate"/></Link></li>)}</ul>
        <Link href={c.more[0]} className="mt-auto inline-flex min-h-11 items-center gap-2 font-medium text-accent-ink">{c.more[1]} <ArrowRight aria-hidden size={17}/></Link>
      </div>)}</div>
    </div></section>
    <section className="container-x py-14 md:py-20">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 className="text-h2">{fr?'Domaines technologiques':'Technology domains'}</h2>
        <Link className="flex items-center gap-3 text-sm font-medium text-accent-ink" href={url('technologies')}>{fr?'Tous les domaines':'View all technologies'} <ArrowRight size={17}/></Link>
      </div>
      <div className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{topics.map((slug,i)=>{
        const e=catalog.find(x=>x.id==='technologies/'+slug)!;
        const Icon=icons[i];
        return <Link key={slug} href={url(e.id)} className="group flex items-center gap-5 border-t py-7 text-lg font-medium hover:text-accent-ink"><Icon size={30} strokeWidth={1.4} className="shrink-0 text-accent-ink"/>{e.title[l]}<ArrowUpRight size={18} className="ml-auto shrink-0 text-slate"/></Link>;
      })}</div>
    </section>
    <section className="bg-white" aria-labelledby="problems"><div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[2fr_3fr]">
      <div><h2 id="problems" className="max-w-md text-h2">{t('Start from the problem','Partir du problème')}</h2>
      <p className="mt-5 max-w-md text-lead text-slate">{t('You do not need to know which technology applies. Pick the situation closest to yours and see a possible pilot.','Inutile de savoir quelle technologie convient. Choisissez la situation la plus proche et voyez un pilote possible.')}</p>
      <Link className="mt-7 inline-flex min-h-11 items-center gap-2 font-medium text-accent-ink" href={url('industries')}>{t('All industries','Tous les secteurs')} <ArrowRight aria-hidden size={17}/></Link></div>
      <ul className="border-t">{problems.map(e=><li key={e.id}><Link className="group grid gap-1 border-b py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6" href={url(e.id)}><span className="text-lg font-medium text-ink group-hover:text-accent-ink">{e.summary[l]}</span><span className="text-sm text-slate">{e.title[l]}</span></Link></li>)}</ul>
    </div></section>
    <section className="on-dark relative overflow-hidden bg-night text-white" aria-labelledby="cycle">
      <div aria-hidden className="coat-rows absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_65%)]"/>
      <div className="container-x relative py-16 md:py-24">
        <h2 id="cycle" className="max-w-3xl text-h2 text-white">{t('How the parts are meant to feed each other','Comment chaque activité doit nourrir les autres')}</h2>
        <p className="mt-5 max-w-2xl text-lead text-muted">{t('This is the operating model we are working toward. These are areas of work, not separate companies.','C’est le modèle que nous cherchons à atteindre. Il s’agit d’axes de travail, pas de sociétés distinctes.')}</p>
        <ol className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">{cycle.map(([slug,text],i)=><li key={slug} className="border-t border-white/25 pt-5">
          <Link href={url('ecosystem/'+slug)} className="inline-flex min-h-8 items-center gap-2 text-lg font-semibold hover:text-accent"><span className="text-accent">{i+1}.</span>{entry('ecosystem/'+slug).title[l].replace('Jabady ','')}</Link>
          <p className="mt-2 leading-relaxed text-white/75">{text}</p>
        </li>)}</ol>
        <p className="mt-10 max-w-2xl text-white/75">{t('Revenue then pays for the next round of research.','Les revenus financent ensuite la recherche suivante.')} <Link href={url('ecosystem')} className="font-medium text-accent underline underline-offset-4">{t('See all eleven areas','Voir les onze axes')}</Link></p>
      </div>
    </section>
    <section className="container-x pt-16 md:pt-24" aria-labelledby="crossings">
      <div className="flex flex-wrap items-center justify-between gap-5"><h2 id="crossings" className="text-h2">{t('Where disciplines meet','Au croisement des disciplines')}</h2>
      <Link className="flex min-h-11 items-center gap-3 text-sm font-medium text-accent-ink" href={url('convergence')}>{t('All intersections','Tous les croisements')} <ArrowRight aria-hidden size={17}/></Link></div>
      <div className="mt-10 grid gap-8 md:grid-cols-3">{crossings.map(e=><Link key={e.id} href={url(e.id)} className="group border-t border-line-strong pt-5"><span className="text-sm text-slate">{e.detail[l]}</span><h3 className="mt-2 text-h3 group-hover:text-accent-ink">{e.title[l]}</h3><p className="mt-3 leading-relaxed text-slate">{e.summary[l]}</p></Link>)}</div>
    </section>
    <section className="container-x py-20"><h2 className="text-h2">{fr?'Une ambition malgache':'Our roots in Madagascar'}</h2>
      <p className="mt-5 max-w-3xl text-lead text-slate">{fr?'Notre ambition est de créer à Madagascar des technologies exportables, des outils multilingues aux systèmes qui restent utiles hors ligne. Nous invitons ingénieurs, universités et entreprises à proposer un problème concret.':'Our founding ambition is to develop original technology in Madagascar that others can use worldwide. That includes language tools that respect regional speech and systems that keep working offline. We welcome proposals from engineers, universities and industry partners.'}</p>
      <div className="mt-7 flex flex-wrap gap-6 font-medium text-accent-ink">{[['/company/vision','Founder vision','Vision'],[url('offers'),'Consulting','Conseil'],['/insights','Engineering insights','Articles'],[url('contact'),'Propose a partnership','Partenariats']].map(([href,en,f])=><Link key={href} href={href}>{fr?f+(href.startsWith('/fr/')?'':' (EN)'):en} ↗</Link>)}</div>
    </section>
  </div>
}
