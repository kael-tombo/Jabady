import { Skeleton, SkeletonCard } from '@/components/jabady/Skeleton';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F8F6F1] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Skeleton className="h-8 w-32 rounded-full mb-6" />
        <Skeleton className="h-12 w-3/4 mb-4" />
        <Skeleton className="h-6 w-full mb-2" />
        <Skeleton className="h-6 w-5/6 mb-10" />
        <Skeleton className="h-12 w-full max-w-xl rounded-lg mb-8" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} withImage={false} />
          ))}
        </div>
      </div>
    </div>
  );
}
