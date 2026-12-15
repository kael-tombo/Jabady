/** Scope reflects the existing catalog of engagements, never a packaged product release. */
export function serviceRecord(group:'solutions'|'capabilities',slug:string){
  return {
    id:group+'/'+slug, visibility:'public', publicationStatus:'published',
    maturity:'PROPOSED', lastVerifiedAt:'2026-12-12',
    source:'/'+group+'/'+slug, evidence:'src/content/'+group+'.ts',
    label:'Proposed project scope · Available for discussion'
  } as const;
}
