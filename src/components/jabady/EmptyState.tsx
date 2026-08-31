import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';
import { Search, Inbox, FileQuestion } from 'lucide-react';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  variant?: 'default' | 'compact';
  className?: string;
}

const defaultIcons = {
  search: Search,
  inbox: Inbox,
  question: FileQuestion,
} as const;

/**
 * Consistent empty state component used across the site.
 * Use `variant="compact"` for inline empty states (e.g. inside a dropdown),
 * default for full sections.
 */
export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  variant = 'default',
  className,
}: EmptyStateProps) {
  const ResolvedIcon = Icon || defaultIcons.inbox;
  const isCompact = variant === 'compact';

  return (
    <div
      className={cn(
        'flex flex-col items-center text-center',
        isCompact ? 'py-8' : 'py-16',
        className
      )}
      role="status"
    >
      <div
        className={cn(
          'rounded-2xl bg-[#FAFAFA] flex items-center justify-center mb-4',
          isCompact ? 'w-12 h-12' : 'w-16 h-16'
        )}
      >
        <ResolvedIcon
          className={cn('text-[#9CA3AF]', isCompact ? 'w-5 h-5' : 'w-7 h-7')}
          aria-hidden="true"
        />
      </div>
      <h3
        className={cn(
          'font-bold text-[#0A0A0F] mb-2',
          isCompact ? 'text-base' : 'text-xl'
        )}
      >
        {title}
      </h3>
      {description && (
        <p
          className={cn(
            'text-[#71717A] leading-relaxed max-w-md',
            isCompact ? 'text-xs' : 'text-sm'
          )}
        >
          {description}
        </p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
