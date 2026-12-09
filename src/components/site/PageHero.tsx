import type { ReactNode } from 'react';
import Breadcrumbs, { type Crumb } from './Breadcrumbs';

/** Dark page header used by every interior page. */
export default function PageHero({
  eyebrow, title, intro, crumbs, children,
}: { eyebrow: string; title: ReactNode; intro?: ReactNode; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <div className="on-dark relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-x relative pb-16 pt-10 sm:pb-24 sm:pt-12">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow mt-12 text-accent sm:mt-16">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-h1 text-white">{title}</h1>
        {intro && <div className="mt-6 max-w-2xl text-lead text-white/70">{intro}</div>}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </div>
  );
}
