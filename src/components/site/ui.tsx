import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Tone = 'paper' | 'white' | 'ink';

const toneClass: Record<Tone, string> = {
  paper: 'bg-paper',
  white: 'bg-white',
  ink: 'bg-ink text-white on-dark',
};

export function Section({
  children, tone = 'paper', className, id, bordered = true, labelledBy,
}: { children: ReactNode; tone?: Tone; className?: string; id?: string; bordered?: boolean; labelledBy?: string }) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(toneClass[tone], bordered && tone !== 'ink' && 'border-t border-line', 'py-20 sm:py-28', className)}
    >
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionEyebrow({ index, label, dark = false }: { index?: string; label: string; dark?: boolean }) {
  return (
    <p className="eyebrow flex items-center gap-3">
      {index && <span className={dark ? 'text-accent' : 'text-accent-ink'}>{index}</span>}
      <span aria-hidden className={cn('h-px w-8', dark ? 'bg-white/25' : 'bg-line-strong')} />
      <span>{label}</span>
    </p>
  );
}

/**
 * Indexed section header. Three layouts so consecutive sections don't repeat:
 * - split:   eyebrow in a left column, title/intro in the right 8 columns
 * - inline:  eyebrow + title on the left, intro + action on the right, bottom-aligned
 * - stacked: everything in one column (for sidebars and narrow rails)
 */
export function SectionHeader({
  index, label, title, intro, id, dark = false, action, layout = 'split', className,
}: {
  index?: string; label: string; title: ReactNode; intro?: ReactNode; id?: string; dark?: boolean;
  action?: ReactNode; layout?: 'split' | 'inline' | 'stacked'; className?: string;
}) {
  const eyebrow = <SectionEyebrow index={index} label={label} dark={dark} />;
  const heading = <h2 id={id} className={cn('text-h2', dark && 'text-white')}>{title}</h2>;
  const introEl = intro && <div className={cn('text-lead', dark ? 'text-white/70' : 'text-slate')}>{intro}</div>;

  if (layout === 'inline') {
    return (
      <div className={cn('mb-12 grid gap-6 sm:mb-16 lg:grid-cols-12 lg:items-end lg:gap-10', className)} data-reveal>
        <div className="lg:col-span-7">
          {eyebrow}
          <div className="mt-6">{heading}</div>
        </div>
        <div className="lg:col-span-5 lg:pb-1">
          {introEl}
          {action && <div className="mt-6">{action}</div>}
        </div>
      </div>
    );
  }

  if (layout === 'stacked') {
    return (
      <div className={cn('mb-12', className)} data-reveal>
        {eyebrow}
        <div className="mt-6">{heading}</div>
        {introEl && <div className="mt-5 max-w-xl">{introEl}</div>}
        {action && <div className="mt-7">{action}</div>}
      </div>
    );
  }

  return (
    <div className={cn('mb-12 grid gap-6 sm:mb-16 lg:grid-cols-12 lg:gap-10', className)} data-reveal>
      <div className="lg:col-span-4">{eyebrow}</div>
      <div className="lg:col-span-8">
        {heading}
        {introEl && <div className="mt-5 max-w-2xl">{introEl}</div>}
        {action && <div className="mt-7">{action}</div>}
      </div>
    </div>
  );
}

type ButtonVariant = 'primary' | 'secondary' | 'onDark' | 'ghostDark';

const buttonClass: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-white hover:bg-ink-3',
  secondary: 'border border-line-strong text-ink hover:border-ink hover:bg-white',
  onDark: 'bg-accent text-ink hover:bg-white',
  ghostDark: 'border border-white/25 text-white hover:border-white hover:bg-white/5',
};

export function ButtonLink({
  href, children, variant = 'primary', className,
}: { href: string; children: ReactNode; variant?: ButtonVariant; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex min-h-12 items-center justify-center gap-2 rounded-[3px] px-6 text-[0.9375rem] font-medium transition-colors duration-200',
        buttonClass[variant],
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function TextLink({ href, children, dark = false, className }: { href: string; children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex min-h-6 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline',
        dark ? 'text-accent' : 'text-accent-ink',
        className,
      )}
    >
      {children}
      <ArrowUpRight aria-hidden className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function Tag({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'accent' | 'dark' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[2px] px-2 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.08em]',
        tone === 'neutral' && 'bg-paper-2 text-slate',
        tone === 'accent' && 'bg-accent-ink/10 text-accent-ink',
        tone === 'dark' && 'bg-white/10 text-white/80',
      )}
    >
      {children}
    </span>
  );
}

/** Numbered hairline list — used instead of card grids for scannable lists. */
export function RuleList({ items, dark = false }: { items: ReactNode[]; dark?: boolean }) {
  return (
    <ul className={cn('border-t', dark ? 'border-line-dark' : 'border-line')}>
      {items.map((item, i) => (
        <li key={i} className={cn('flex gap-5 border-b py-4', dark ? 'border-line-dark text-white/80' : 'border-line text-graphite')}>
          <span className={cn('font-mono text-xs pt-1', dark ? 'text-white/55' : 'text-mist')}>{String(i + 1).padStart(2, '0')}</span>
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** In-page jump links for a dark page header, e.g. to each section of a long page. */
export function JumpNav({ label, items }: { label: string; items: { id: string; title: string }[] }) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-2">
      {items.map((it) => (
        <a key={it.id} href={`#${it.id}`} className="rounded-[3px] border border-white/20 px-3 py-2 text-sm text-white/80 hover:border-white hover:text-white">{it.title}</a>
      ))}
    </nav>
  );
}
