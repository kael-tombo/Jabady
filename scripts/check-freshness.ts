import {catalog} from '../src/ecosystem/catalog';
import {serviceRecord} from '../src/ecosystem/services';
import {solutions} from '../src/content/solutions';
import {capabilities} from '../src/content/capabilities';

const records=[
  ...catalog,
  ...solutions.map(s=>serviceRecord('solutions',s.slug)),
  ...capabilities.map(c=>serviceRecord('capabilities',c.slug)),
];
const today=Date.parse(process.argv[2]??new Date().toISOString().slice(0,10));
if(!Number.isFinite(today))throw Error('Expected an ISO date');
const stale=records.filter(e=>{
  const age=(today-Date.parse(e.lastVerifiedAt))/86400000;
  return !Number.isFinite(age)||age<0||age>90;
});
console.log(records.length,'records checked,',stale.length,'require date review.');
for(const e of stale)console.log(e.id,e.lastVerifiedAt);
if(stale.length)process.exitCode=1;
