import { notFound } from 'next/navigation';
import { routes } from '@/ecosystem/catalog';
import Directory from '@/ecosystem/Directory';
import Home from '@/ecosystem/Home';
import { metadataFor } from '@/ecosystem/meta';

type Props={params:Promise<{atlas:string[]}>};

export function generateStaticParams(){
  return routes.filter(p=>p!=='/'&&p!=='/industries').map(p=>({atlas:p.slice(1).split('/')}));
}
async function resolve({params}:Props){
  const {atlas}=await params;
  if(!routes.includes('/'+atlas.join('/')))notFound();
  const fr=atlas[0]==='fr';
  return {fr,id:atlas.slice(fr?1:0).join('/')};
}
export async function generateMetadata(props:Props){
  const {fr,id}=await resolve(props);
  return metadataFor(id,fr);
}
export default async function Page(props:Props){
  const {fr,id}=await resolve(props);
  return id?<Directory id={id} fr={fr}/>:<Home fr/>;
}
