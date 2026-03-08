'use client';

import { useEvents } from '@/hooks/useEvents';
import { EventGrid } from '@/components/events/EventGrid';
import { EventFilters } from '@/components/events/EventFilters';
import { useState } from 'react';

export default function EventsPage() {
  const [filters, setFilters] = useState<{ source?: string; dateFrom?: string; dateTo?: string }>({});
  const { events, loading } = useEvents({ filters });

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Events in Sydney</h1>
        <EventFilters filters={filters} onChange={setFilters} />
        <EventGrid events={events} loading={loading} />
      </div>
    </main>
  );
}
