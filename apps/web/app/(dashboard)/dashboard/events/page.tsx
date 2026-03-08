'use client';

import { useEvents } from '@/hooks/useEvents';
import { DataTable } from '@/components/dashboard/DataTable';
import { EventDetailPanel } from '@/components/dashboard/EventDetailPanel';
import { ImportButton } from '@/components/dashboard/ImportButton';
import { useState } from 'react';

export default function DashboardEventsPage() {
  const { events, loading, refetch } = useEvents({ dashboard: true });
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Events Management</h1>
        <ImportButton onImport={() => refetch()} />
      </div>
      <DataTable
        events={events}
        loading={loading}
        onSelectEvent={setSelectedEventId}
      />
      {selectedEventId && (
        <EventDetailPanel
          eventId={selectedEventId}
          onClose={() => setSelectedEventId(null)}
        />
      )}
    </div>
  );
}
