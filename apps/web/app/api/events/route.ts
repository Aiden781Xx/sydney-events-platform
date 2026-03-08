import { NextRequest, NextResponse } from 'next/server';
import { connectDB, EventModel } from '@sydney-events/database';

const TEMP_EVENTS = [
  { id: 'temp-1', source: 'eventbrite' as const, title: 'Sydney Opera House Guided Tour', startDate: new Date(Date.now() + 86400000), location: { venue: 'Sydney Opera House', city: 'Sydney' }, status: 'active' as const, price: 'From $47', imageUrl: 'https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?w=400&h=225&fit=crop' },
  { id: 'temp-2', source: 'humanitix' as const, title: 'Harbour Bridge Climb Experience', startDate: new Date(Date.now() + 172800000), location: { venue: 'Sydney Harbour Bridge', city: 'Sydney' }, status: 'active' as const, price: 'From $174', imageUrl: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&h=225&fit=crop' },
  { id: 'temp-3', source: 'timeout' as const, title: 'Bondi Beach Yoga Sunrise', startDate: new Date(Date.now() + 259200000), location: { venue: 'Bondi Beach', city: 'Sydney' }, status: 'active' as const, price: 'Free', isFree: true, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=225&fit=crop' },
  { id: 'temp-4', source: 'facebook' as const, title: 'Darling Harbour Fireworks Night', startDate: new Date(Date.now() + 345600000), location: { venue: 'Darling Harbour', city: 'Sydney' }, status: 'active' as const, price: 'Free', isFree: true, imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=225&fit=crop' },
  { id: 'temp-5', source: 'eventbrite' as const, title: 'Rocks Market Weekend Stalls', startDate: new Date(Date.now() + 432000000), location: { venue: 'The Rocks', city: 'Sydney' }, status: 'active' as const, price: 'Free entry', imageUrl: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=225&fit=crop' },
  { id: 'temp-6', source: 'humanitix' as const, title: 'Royal Botanic Gardens Walking Tour', startDate: new Date(Date.now() + 518400000), location: { venue: 'Royal Botanic Gardens', city: 'Sydney' }, status: 'active' as const, price: 'From $25', imageUrl: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&h=225&fit=crop' },
  { id: 'temp-7', source: 'timeout' as const, title: 'Newtown Street Food Festival', startDate: new Date(Date.now() + 604800000), location: { venue: 'King Street, Newtown', city: 'Sydney' }, status: 'active' as const, price: 'Pay per vendor', imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=225&fit=crop' },
  { id: 'temp-8', source: 'facebook' as const, title: 'Luna Park Family Fun Day', startDate: new Date(Date.now() + 691200000), location: { venue: 'Luna Park Sydney', city: 'Milsons Point' }, status: 'active' as const, price: 'From $55', imageUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&h=225&fit=crop' },
  { id: 'temp-9', source: 'eventbrite' as const, title: 'Taronga Zoo Wildlife Encounter', startDate: new Date(Date.now() + 777600000), location: { venue: 'Taronga Zoo', city: 'Sydney' }, status: 'active' as const, price: 'From $49', imageUrl: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&h=225&fit=crop' },
  { id: 'temp-10', source: 'humanitix' as const, title: 'Vivid Sydney Light Festival', startDate: new Date(Date.now() + 864000000), location: { venue: 'Circular Quay', city: 'Sydney' }, status: 'active' as const, price: 'Free', isFree: true, imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=225&fit=crop' },
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const source = searchParams.get('source');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = Math.min(parseInt(searchParams.get('limit') || '24'), 100);
  const skip = (page - 1) * limit;

  const returnTemp = () => {
    const filtered = source ? TEMP_EVENTS.filter((e) => e.source === source) : TEMP_EVENTS;
    const sliced = filtered.slice(skip, skip + limit);
    return NextResponse.json({ events: sliced, total: filtered.length, page, limit });
  };

  try {
    await Promise.race([
      connectDB(),
      new Promise((_, reject) => setTimeout(() => reject(new Error('DB timeout')), 5000)),
    ]);
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');
    const query: Record<string, unknown> = { status: 'active' };
    if (source) query.source = source;
    if (dateFrom || dateTo) {
      query.startDate = {};
      if (dateFrom) (query.startDate as Record<string, Date>).$gte = new Date(dateFrom);
      if (dateTo) (query.startDate as Record<string, Date>).$lte = new Date(dateTo);
    }

    const [raw, total] = await Promise.all([
      EventModel.find(query).sort({ startDate: 1 }).skip(skip).limit(limit).lean(),
      EventModel.countDocuments(query),
    ]);

    if (raw.length > 0) {
      const events = raw.map((e: { _id: { toString: () => string }; [k: string]: unknown }) => ({
        ...e,
        id: e._id?.toString?.() ?? e.id,
      }));
      return NextResponse.json({ events, total, page, limit });
    }

    const filtered = source ? TEMP_EVENTS.filter((e) => e.source === source) : TEMP_EVENTS;
    const sliced = filtered.slice(skip, skip + limit);
    return NextResponse.json({ events: sliced, total: filtered.length, page, limit });
  } catch {
    return returnTemp();
  }
}
