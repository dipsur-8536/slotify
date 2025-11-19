import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export function SkeletonDemo() {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Skeleton Demo</h2>
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
        <Skeleton className="h-4 w-[230px]" />
      </div>
    </div>
  );
}