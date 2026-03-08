'use client';

import { useState } from 'react';
import type { Event } from '@sydney-events/shared-types';
import { submitTicketRequest } from '@/lib/api';

interface TicketModalProps {
  event: Event;
  open: boolean;
  onClose: () => void;
}

export function TicketModal({ event, open, onClose }: TicketModalProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitTicketRequest({
        eventId: event.id || (event as { _id?: string })._id?.toString() || '',
        email,
        name,
        message: message || undefined,
      });
      setDone(true);
      setTimeout(onClose, 1500);
    } catch {
      alert('Failed to submit request');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  const date = new Date(event.startDate).toLocaleDateString('en-AU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start">
            <h2 className="text-xl font-bold">{event.title}</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">×</button>
          </div>
          <p className="text-gray-600 mt-1">{date}</p>
          {event.description && (
            <p className="mt-3 text-sm line-clamp-4">{event.description}</p>
          )}
          {done ? (
            <p className="mt-4 text-green-600 font-medium">Request submitted! We&apos;ll be in touch.</p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border rounded-lg px-3 py-2"
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border rounded-lg px-3 py-2"
              />
              <textarea
                placeholder="Message (optional)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full border rounded-lg px-3 py-2"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Request Ticket'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
