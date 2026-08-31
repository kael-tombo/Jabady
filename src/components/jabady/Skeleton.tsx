import { cn } from '@/lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional gradient shimmer — default is solid muted color */
  variant?: 'default' | 'shimmer';
}

/**
 * Skeleton placeholder for loading states.
 * Uses brand palette to maintain visual consistency.
 */
export function Skeleton({ className, variant = 'default', ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        'rounded-md bg-[#E4E4E7]/60',
        variant === 'shimmer' && 'animate-shimmer',
        className
      )}
      aria-hidden="true"
      {...props}
    />
  );
}

interface SkeletonTextProps {
  lines?: number;
  className?: string;
  lineHeight?: 'sm' | 'md' | 'lg';
}

const lineHeights = {
  sm: 'h-3',
  md: 'h-4',
  lg: 'h-5',
};

/** Multi-line text skeleton */
export function SkeletonText({ lines = 3, className, lineHeight = 'md' }: SkeletonTextProps) {
  const h = lineHeights[lineHeight];
  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn(h, i === lines - 1 ? 'w-2/3' : 'w-full')}
        />
      ))}
    </div>
  );
}

interface SkeletonCardProps {
  /** Show image placeholder at top */
  withImage?: boolean;
  /** Show avatar + name row */
  withAvatar?: boolean;
  className?: string;
}

/** Card-shaped skeleton for blog/case-study/team grids */
export function SkeletonCard({ withImage = true, withAvatar = false, className }: SkeletonCardProps) {
  return (
    <div className={cn('rounded-2xl border border-[#E4E4E7] bg-white overflow-hidden', className)}>
      {withImage && <Skeleton className="h-48 w-full rounded-none" variant="shimmer" />}
      <div className="p-6 space-y-4">
        {withAvatar && (
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-2 w-16" />
            </div>
          </div>
        )}
        <Skeleton className="h-5 w-3/4" />
        <SkeletonText lines={3} lineHeight="sm" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}
