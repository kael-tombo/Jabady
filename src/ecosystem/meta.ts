import type { Metadata } from 'next';
import { absoluteUrl,site } from '@/config/site';
import { catalog, sections, type Section, pathFor } from './catalog';
export function metadataFor(id:string,fr:boolean):Metadata {
  const l=fr?1:0;
  const e=catalog.find(x=>x.id===id);
  const title=e?.title[l]??sections[id as Section]?.[l]??(id==='explore'?(fr?'Explorer Jabady':'Explore Jabady'):id==='concierge'?'Jabady AI Concierge':fr?'Jabady Technology — Concevoir demain':'Jabady Technology — Engineering Tomorrow');
  const description=e?.summary[l]??(fr?'Découvrez les produits, les pistes de recherche et le travail d’ingénierie de Jabady à Madagascar.':site.description);
  const canonical=pathFor(id,fr);
  return {title:id?title:{absolute:title},description,alternates:{canonical,languages:{en:absoluteUrl(pathFor(id,false)),fr:absoluteUrl(pathFor(id,true))}},
    openGraph:{title,description,url:canonical,locale:fr?'fr_FR':'en_US',images:['/opengraph-image']},
    twitter:{card:'summary_large_image',title,description,images:['/opengraph-image']}};
}
