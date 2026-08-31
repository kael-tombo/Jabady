import { Skeleton } from '@/components/jabady/Skeleton';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F8F6F1]">
      {/* Header skeleton */}
      <div className="h-20 bg-white border-b border-[#DDD8CE]" />

      {/* Hero skeleton */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Skeleton className="h-8 w-32 rounded-full mb-8" />
        <Skeleton className="h-16 w-full mb-4" />
        <Skeleton className="h-16 w-3/4 mb-8" />
        <Skeleton className="h-6 w-full mb-2" />
        <Skeleton className="h-6 w-5/6 mb-10" />
        <div className="flex gap-4 mb-12">
          <Skeleton className="h-14 w-56 rounded-xl" />
          <Skeleton className="h-14 w-44 rounded-xl" />
        </div>
        <div className="flex gap-6">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-32" />
        </div>
      </div>

      {/* Content skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-[#DDD8CE] bg-white p-6">
              <Skeleton className="h-12 w-12 rounded-xl mb-4" />
              <Skeleton className="h-5 w-3/4 mb-3" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-5/6 mb-2" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
