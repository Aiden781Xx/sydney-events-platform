'use client';

import type { EventStatus } from '@sydney-events/shared-types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: EventStatus;
}

const styles: Record<EventStatus, string> = {
  draft: 'bg-gray-100 text-gray-800',
  active: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  completed: 'bg-blue-100 text-blue-800',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'px-2 py-1 rounded text-xs font-medium capitalize',
        styles[status] || 'bg-gray-100'
      )}
    >
      {status}
    </span>
  );
}
