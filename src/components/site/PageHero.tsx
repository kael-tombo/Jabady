import type { ReactNode } from 'react';
import Breadcrumbs, { type Crumb } from './Breadcrumbs';

/**
 * Dark page header used by every interior page. `aside` adds an illustration
 * beside the text from the lg breakpoint; it is hidden on smaller screens so it
 * never pushes the heading or form down.
 */
export default function PageHero({
  eyebrow, title, intro, crumbs, children, aside, fr = false,
}: { eyebrow: string; title: ReactNode; intro?: ReactNode; crumbs: Crumb[]; children?: ReactNode; aside?: ReactNode; fr?: boolean }) {
  return (
    <div className="on-dark relative overflow-hidden bg-night text-white">
      <div aria-hidden className="coat-rows absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-x relative pb-16 pt-10 sm:pb-24 sm:pt-12">
        <Breadcrumbs items={crumbs} fr={fr} />
        <div className={aside ? 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-10' : undefined}>
          <div className={aside ? 'lg:col-span-7' : undefined}>
            <p className="eyebrow mt-12 text-accent sm:mt-16">{eyebrow}</p>
            <h1 className="mt-5 max-w-4xl text-h1 text-white">{title}</h1>
            {intro && <div className="mt-6 max-w-2xl text-lead text-white/70">{intro}</div>}
            {children && <div className="mt-9">{children}</div>}
          </div>
          {aside && <div className="hidden lg:col-span-5 lg:mt-12 lg:flex lg:justify-end">{aside}</div>}
        </div>
      </div>
    </div>
  );
}
