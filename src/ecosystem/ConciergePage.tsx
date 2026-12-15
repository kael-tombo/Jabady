import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { modes } from '@/concierge/modes';
import { chatEnabled } from '@/components/concierge/ask';
import Workspace from '@/components/concierge/Workspace';
import JsonLd from '@/components/site/JsonLd';
import { absoluteUrl } from '@/config/site';
import Explorer from './Explorer';
import { pathFor } from './catalog';
import type { Row } from './search';

/**
 * /ai-concierge. With the chat service on, the conversation fills the screen. Without it, the page says so and still
 * guides the visitor: the same six starting points, each with pages to read, and a search of everything public.
 */
export default function ConciergePage({rows,fr}:{rows:Row[];fr:boolean}){
  const l=fr?1:0;
  const t=(en:string,f:string)=>fr?f:en;
  const url=(path:string)=>pathFor(path,fr);
  const crumbs=[[t('Home','Accueil'),''],[t('AI Concierge','Concierge IA'),'ai-concierge']];
  return <div lang={fr?'fr':'en'}>
    <JsonLd data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map(([name,id],i)=>({'@type':'ListItem',position:i+1,name,item:absoluteUrl(url(id))}))}}/>
    {chatEnabled?<Workspace fr={fr}/>:<>
      <div className="on-dark bg-night text-white"><div className="container-x py-14 md:py-20">
        <h1 className="max-w-4xl text-h1 text-white">{t('Explore what’s possible with Jabady.','Explorez ce qui est possible avec Jabady.')}</h1>
        <p className="mt-5 max-w-2xl text-lead text-white/80">{t('Choose what brings you here. Live conversation with Jabady AI is not open yet, so this page points you to the right place and searches everything we publish.','Choisissez ce qui vous amène. La conversation avec Jabady AI n’est pas encore ouverte : cette page vous oriente et cherche dans tout ce que nous publions.')}</p>
      </div></div>
      <div className="container-x grid gap-x-12 py-12 md:grid-cols-2 lg:py-16">{modes.map(m=><section key={m.id} id={m.id} aria-labelledby={m.id+'-title'} className="border-t border-line-strong py-7">
        <h2 id={m.id+'-title'} className="text-h3">{m.name[l]}</h2>
        <p className="mt-2 max-w-lg leading-relaxed text-slate">{m.helps[l]}</p>
        <ul className="mt-3 flex flex-wrap gap-x-6">{m.pages.map(p=><li key={p.path}><Link href={url(p.path)} className="inline-flex min-h-11 items-center gap-2 font-medium text-accent-ink">{p.label[l]} <ArrowRight aria-hidden size={16}/></Link></li>)}</ul>
      </section>)}</div>
    </>}
    <section id="search" aria-labelledby="search-title" className="container-x border-t py-12 lg:py-16">
      <h2 id="search-title" className="text-h2">{t('Search our public pages','Chercher dans nos pages publiques')}</h2>
      <Explorer rows={rows} guide fr={fr}/>
    </section>
  </div>;
}
