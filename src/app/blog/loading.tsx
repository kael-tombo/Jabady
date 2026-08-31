import { Skeleton, SkeletonCard } from '@/components/jabady/Skeleton';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F8F6F1] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Skeleton className="h-8 w-32 rounded-full mb-6" />
        <Skeleton className="h-12 w-2/3 mb-4" />
        <Skeleton className="h-6 w-full mb-2" />
        <Skeleton className="h-6 w-5/6 mb-10" />
        <div className="flex gap-3 mb-8">
          <Skeleton className="h-12 w-64 rounded-lg" />
          <Skeleton className="h-12 w-32 rounded-lg" />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </div>
  );
}
