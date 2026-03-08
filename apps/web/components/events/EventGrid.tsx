'use client';

import type { Event } from '@sydney-events/shared-types';
import { EventCard } from './EventCard';

interface EventGridProps {
  events: Event[];
  loading?: boolean;
}

export function EventGrid({ events, loading }: EventGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="border rounded-lg overflow-hidden bg-gray-100 animate-pulse">
            <div className="aspect-video bg-gray-200" />
            <div className="p-4 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/4" />
              <div className="h-5 bg-gray-200 rounded w-3/4" />
              <div className="h-4 bg-gray-200 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="mt-6 text-center py-12 text-gray-500">
        <p>No events found. Events will appear here once the scraper runs.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
      {events.map((event, i) => (
        <EventCard key={(event as Event & { id?: string }).id ?? i} event={event as Event} />
      ))}
    </div>
  );
}
