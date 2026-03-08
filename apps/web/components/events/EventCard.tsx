'use client';

import type { Event } from '@sydney-events/shared-types';
import { TicketModal } from './TicketModal';
import { useState } from 'react';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const [showModal, setShowModal] = useState(false);
  const date = new Date(event.startDate).toLocaleDateString('en-AU', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
  const location = event.location?.venue || event.location?.city || 'Sydney';

  return (
    <>
      <div
        className="border rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        onClick={() => setShowModal(true)}
      >
        {event.imageUrl && (
          <div className="aspect-video bg-gray-200">
            <img
              src={event.imageUrl}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="p-4">
          <span className="text-xs font-medium text-indigo-600 uppercase">{event.source}</span>
          <h3 className="font-semibold mt-1 line-clamp-2">{event.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{date} • {location}</p>
          {event.price && (
            <p className="text-sm font-medium mt-1">{event.price}</p>
          )}
        </div>
      </div>
      <TicketModal
        event={event}
        open={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}
