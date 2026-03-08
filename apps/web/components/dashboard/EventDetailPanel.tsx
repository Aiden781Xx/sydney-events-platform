'use client';

import { useEffect, useState } from 'react';

interface EventDetailPanelProps {
  eventId: string;
  onClose: () => void;
}

export function EventDetailPanel({ eventId, onClose }: EventDetailPanelProps) {
  const [event, setEvent] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    const base = typeof window !== 'undefined' ? window.location.origin : '';
    fetch(`${base}/api/dashboard/events`)
      .then((r) => r.json())
      .then((data) => {
        const found = (data.events || []).find(
          (e: { _id?: string; id?: string }) =>
            e._id?.toString() === eventId || e.id === eventId
        );
        setEvent(found || null);
      });
  }, [eventId]);

  if (!event) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
      <div className="bg-white rounded-t-lg sm:rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start">
            <h2 className="text-xl font-bold">{event.title as string}</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
          </div>
          <div className="mt-4 space-y-2 text-sm">
            <p><span className="font-medium">Source:</span> {event.source as string}</p>
            <p><span className="font-medium">Date:</span> {event.startDate && new Date(event.startDate as string).toLocaleString('en-AU')}</p>
            <p><span className="font-medium">Status:</span> {event.status as string}</p>
            {event.url && (
              <a href={event.url as string} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                View original
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
