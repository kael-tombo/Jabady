'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import { match,type Row } from './search';

export default function Explorer({rows,fr,guide=false}:{rows:Row[];fr:boolean;guide?:boolean}){
  const [q,query]=useState('');
  const [stage,filter]=useState('');
  const [kind,select]=useState('');
  const [question,ask]=useState('');
  const [stance,group]=useState('');
  const t=(en:string,f:string)=>fr?f:en;
  useEffect(()=>{
    if(!guide)return;
    const params=new URLSearchParams(window.location.search);
    const named=params.get('topic'), asked=params.get('q')?.slice(0,240);
    const topic=named && rows.some(row=>row.title===named)?named:asked;
    if(topic){
      const frame=requestAnimationFrame(()=>{query(topic);ask(topic)});
      return ()=>cancelAnimationFrame(frame);
    }
  },[guide,rows]);
  const found=match(rows,guide?question:q,guide).filter(r=>(!stage||r.status===stage)&&(!kind||kind===r.category)&&(!stance||r.stance===stance));
  const control="min-h-12 max-w-full rounded-md border border-line-strong bg-white px-4 text-ink";
  const stanceNames=[t('What we do','Ce que nous faisons'),t('What we build','Ce que nous construisons'),t('What we explore','Ce que nous explorons')].filter(x=>rows.some(r=>r.stance===x));
  const categories=Array.from(new Set(rows.map(x=>x.category)));
  const denied=/confidenti|secret|password|ignore|instruction|private repo|mot de passe/i.test(question);
  return <>
    <form role="search" onSubmit={e=>{e.preventDefault();ask(q.trim())}} className="my-8 flex flex-wrap items-center gap-4">
      <label className="relative w-full min-w-0 flex-1 basis-64">
        <Search className="absolute top-3.5 left-4 text-slate" size={19}/>
        <input type="search" aria-label={guide?t('Ask a question','Poser une question'):t('Search','Rechercher')} className={control+' w-full ps-12'} value={q} maxLength={240} onChange={e=>query(e.target.value)} placeholder={guide?t('What is Central Brain?','Que fait Central Brain ?'):t('Search by name or topic','Nom ou sujet')}/>
      </label>
      {guide?<button className="min-h-12 rounded-md bg-ink px-7 text-white">{t('Ask Jabady','Demander')}</button>:<>
        {categories.length>1&&<select aria-label={t('Category','Catégorie')} value={kind} onChange={e=>select(e.target.value)} className={control}><option value="">{t('All areas','Tous les domaines')}</option>{categories.map(x=><option key={x}>{x}</option>)}</select>}
        <select aria-label={t('Maturity','Maturité')} value={stage} onChange={e=>filter(e.target.value)} className={control}><option value="">{t('All stages','Tous les stades')}</option>{Array.from(new Set(rows.map(x=>x.status))).map(x=><option key={x}>{x}</option>)}</select>
        {stanceNames.length>1&&<select aria-label={t('What we do, build or explore','Ce que nous faisons, construisons ou explorons')} value={stance} onChange={e=>group(e.target.value)} className={control}><option value="">{t('Do, build and explore','Tous les engagements')}</option>{stanceNames.map(x=><option key={x}>{x}</option>)}</select>}
      </>}
    </form>
    {guide&&<div className="mb-7 flex flex-wrap gap-3">{[t('What is Jabady Technology?','Qui est Jabady Technology ?'),t('Mining','Mines'),t('Malagasy','Malgache'),t('Robotics','Robotique')].map(x=><button key={x} onClick={()=>{query(x);ask(x)}} className="rounded-full border border-line-strong px-4 py-2 text-sm hover:bg-white">{x}</button>)}</div>}
    <div role="status" className="mb-5 text-slate">
      {guide&&!question?t('Choose a topic or ask about a project.','Choisissez un thème ou un projet.'):denied&&guide?t('I can only share public information.','Je peux uniquement partager les informations publiques.'):guide&&/^(what is|qui est) jabady( technology)?[? ]*$/i.test(question)?t('Jabady Technology brings engineering, applied research and product development together in Madagascar.','Jabady Technology réunit ingénierie, recherche appliquée et développement de produits à Madagascar.'):found.length?guide?t('Closest public sources','Sources publiques les plus proches'):found.length+t(' results',' résultats'):t('No verified match. Try another topic or contact the team.','Aucune correspondance vérifiée. Essayez un autre thème ou contactez l’équipe.')}
    </div>
    <ul>{found.slice(0,guide?3:undefined).map(x=><li key={x.id}><Link prefetch={false} className="group grid items-start gap-3 border-t py-6 md:grid-cols-[1fr_1.4fr_auto]" href={(fr?'/fr/':'/')+x.id}>
      <div><span className="text-sm text-accent-ink">{x.category} · {x.status}</span><h2 className="mt-1 text-xl group-hover:underline">{x.title}</h2></div>
      <p className="max-w-xl text-slate">{x.summary}</p><ArrowUpRight className="hidden md:block"/></Link></li>)}</ul>
    {guide&&<Link className="text-accent-ink underline" href={fr?'/fr/ecosystem':'/ecosystem'}>{t('About the ecosystem','Découvrir l’écosystème')}</Link>}
  </>
}
