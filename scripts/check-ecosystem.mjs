// Run only against the locally built standalone artifact. No credentials, mutations or model calls.
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { once } from 'node:events';
const base='http://127.0.0.1:41783';
const server=spawn(process.execPath,['.next/standalone/server.js'],{env:{...process.env,PORT:'41783',HOSTNAME:'127.0.0.1'},stdio:['ignore','pipe','inherit']});
try {
  await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Startup failed')})]);
  const response=await fetch(base+'/sitemap.xml');
  assert.equal(response.status,200);
  const paths=new Set(Array.from((await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g),m=>new URL(m[1]).pathname));
  assert(paths.size>200);
  const queue=[...paths], links=new Set();
  await Promise.all(Array.from({length:4},async()=>{
    while(queue.length){
      const path=queue.pop();
      const res=await fetch(base+path,{redirect:'manual'});
      const html=await res.text();
      assert.equal(res.status,200,path);
      assert(html.includes('<h1'),path);
      assert(!html.includes('ss-reload-suppress'),path);
      const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      assert(canonical,path);
      assert.equal(new URL(canonical).pathname,path);
      assert(!/jabady-founder-knowledge|MASTER_IDEA_INDEX|FOUNDER_ONLY/.test(html),path);
      if(path.startsWith('/fr/')||path==='/fr'){
        assert(html.includes('lang="fr"'),path);
        assert(html.includes('hrefLang="en"')||html.includes('hreflang="en"'),path);
      }
      for(const [,link] of html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g))links.add(new URL(link,base).pathname);
    }
  }));
  for(const path of links)if(!paths.has(path)){
    const r=await fetch(base+path,{redirect:'manual'});
    assert(r.status<400,path+' '+r.status);
  }
  for(const [old,target] of [['/about','/company'],['/labs','/research'],['/privacy','/legal/privacy'],['/services','/capabilities']]){
    const res=await fetch(base+old,{redirect:'manual'});
    assert.equal(res.status,308,old);
    assert.equal(new URL(res.headers.get('location'),base).pathname,target);
  }
  assert.equal((await fetch(base+'/products/missing-product')).status,404);
  console.log('Verified',paths.size,'sitemap pages,',links.size,'internal link paths, four redirects and 404 behavior.');
} finally { server.kill(); }
