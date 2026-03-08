'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Event } from '@sydney-events/shared-types';

const TEMP_EVENTS: Partial<Event>[] = [
  { id: 'temp-1', source: 'eventbrite', title: 'Sydney Opera House Guided Tour', startDate: new Date(Date.now() + 86400000), location: { venue: 'Sydney Opera House', city: 'Sydney' }, status: 'active', price: 'From $47', imageUrl: 'https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?w=400&h=225&fit=crop' },
  { id: 'temp-2', source: 'humanitix', title: 'Harbour Bridge Climb Experience', startDate: new Date(Date.now() + 172800000), location: { venue: 'Sydney Harbour Bridge', city: 'Sydney' }, status: 'active', price: 'From $174', imageUrl: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&h=225&fit=crop' },
  { id: 'temp-3', source: 'timeout', title: 'Bondi Beach Yoga Sunrise', startDate: new Date(Date.now() + 259200000), location: { venue: 'Bondi Beach', city: 'Sydney' }, status: 'active', price: 'Free', isFree: true, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=225&fit=crop' },
  { id: 'temp-4', source: 'facebook', title: 'Darling Harbour Fireworks Night', startDate: new Date(Date.now() + 345600000), location: { venue: 'Darling Harbour', city: 'Sydney' }, status: 'active', price: 'Free', isFree: true, imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=225&fit=crop' },
  { id: 'temp-5', source: 'eventbrite', title: 'Rocks Market Weekend Stalls', startDate: new Date(Date.now() + 432000000), location: { venue: 'The Rocks', city: 'Sydney' }, status: 'active', price: 'Free entry', imageUrl: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=225&fit=crop' },
  { id: 'temp-6', source: 'humanitix', title: 'Royal Botanic Gardens Walking Tour', startDate: new Date(Date.now() + 518400000), location: { venue: 'Royal Botanic Gardens', city: 'Sydney' }, status: 'active', price: 'From $25', imageUrl: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&h=225&fit=crop' },
  { id: 'temp-7', source: 'timeout', title: 'Newtown Street Food Festival', startDate: new Date(Date.now() + 604800000), location: { venue: 'King Street, Newtown', city: 'Sydney' }, status: 'active', price: 'Pay per vendor', imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=225&fit=crop' },
  { id: 'temp-8', source: 'facebook', title: 'Luna Park Family Fun Day', startDate: new Date(Date.now() + 691200000), location: { venue: 'Luna Park Sydney', city: 'Milsons Point' }, status: 'active', price: 'From $55', imageUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&h=225&fit=crop' },
  { id: 'temp-9', source: 'eventbrite', title: 'Taronga Zoo Wildlife Encounter', startDate: new Date(Date.now() + 777600000), location: { venue: 'Taronga Zoo', city: 'Sydney' }, status: 'active', price: 'From $49', imageUrl: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&h=225&fit=crop' },
  { id: 'temp-10', source: 'humanitix', title: 'Vivid Sydney Light Festival', startDate: new Date(Date.now() + 864000000), location: { venue: 'Circular Quay', city: 'Sydney' }, status: 'active', price: 'Free', isFree: true, imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=225&fit=crop' },
];

interface UseEventsOptions {
  dashboard?: boolean;
  filters?: { source?: string; dateFrom?: string; dateTo?: string };
}

export function useEvents(options: UseEventsOptions = {}) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const base = typeof window !== 'undefined' ? window.location.origin : '';
      let url: string;
      if (options.dashboard) {
        url = `${base}/api/dashboard/events`;
      } else {
        const filters = options.filters || {};
        const params = Object.fromEntries(
          Object.entries(filters).filter(([, v]) => v != null && v !== '') as [string, string][]
        );
        url = `/api/events?${new URLSearchParams(params).toString()}`;
      }
      const res = await fetch(url);
      const data = await res.json().catch(() => ({}));
      const list = Array.isArray(data.events) ? data.events : [];
      setEvents(list.length > 0 ? list : (TEMP_EVENTS as Event[]));
    } catch {
      setEvents(TEMP_EVENTS as Event[]);
    } finally {
      setLoading(false);
    }
  }, [options.dashboard, options.filters?.source, options.filters?.dateFrom, options.filters?.dateTo]);

  useEffect(() => {
    load();
  }, [load]);

  return { events, loading, refetch: load };
}
