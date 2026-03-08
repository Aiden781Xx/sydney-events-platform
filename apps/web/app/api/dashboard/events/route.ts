import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB, EventModel } from '@sydney-events/database';

const TEMP_EVENTS = [
  { id: 'temp-1', source: 'eventbrite', title: 'Sydney Opera House Guided Tour', startDate: new Date(Date.now() + 86400000), location: { venue: 'Sydney Opera House', city: 'Sydney' }, status: 'active' },
  { id: 'temp-2', source: 'humanitix', title: 'Harbour Bridge Climb Experience', startDate: new Date(Date.now() + 172800000), location: { venue: 'Sydney Harbour Bridge', city: 'Sydney' }, status: 'active' },
  { id: 'temp-3', source: 'timeout', title: 'Bondi Beach Yoga Sunrise', startDate: new Date(Date.now() + 259200000), location: { venue: 'Bondi Beach', city: 'Sydney' }, status: 'active' },
  { id: 'temp-4', source: 'facebook', title: 'Darling Harbour Fireworks Night', startDate: new Date(Date.now() + 345600000), location: { venue: 'Darling Harbour', city: 'Sydney' }, status: 'active' },
  { id: 'temp-5', source: 'eventbrite', title: 'Rocks Market Weekend Stalls', startDate: new Date(Date.now() + 432000000), location: { venue: 'The Rocks', city: 'Sydney' }, status: 'active' },
  { id: 'temp-6', source: 'humanitix', title: 'Royal Botanic Gardens Walking Tour', startDate: new Date(Date.now() + 518400000), location: { venue: 'Royal Botanic Gardens', city: 'Sydney' }, status: 'active' },
  { id: 'temp-7', source: 'timeout', title: 'Newtown Street Food Festival', startDate: new Date(Date.now() + 604800000), location: { venue: 'King Street, Newtown', city: 'Sydney' }, status: 'active' },
  { id: 'temp-8', source: 'facebook', title: 'Luna Park Family Fun Day', startDate: new Date(Date.now() + 691200000), location: { venue: 'Luna Park Sydney', city: 'Milsons Point' }, status: 'active' },
  { id: 'temp-9', source: 'eventbrite', title: 'Taronga Zoo Wildlife Encounter', startDate: new Date(Date.now() + 777600000), location: { venue: 'Taronga Zoo', city: 'Sydney' }, status: 'active' },
  { id: 'temp-10', source: 'humanitix', title: 'Vivid Sydney Light Festival', startDate: new Date(Date.now() + 864000000), location: { venue: 'Circular Quay', city: 'Sydney' }, status: 'active' },
];

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    await connectDB();
    const raw = await EventModel.find().sort({ startDate: -1 }).limit(500).lean();
    if (raw.length > 0) {
      const events = raw.map((e: { _id: { toString: () => string }; [k: string]: unknown }) => ({
        ...e,
        id: e._id?.toString?.() ?? e.id,
      }));
      return NextResponse.json({ events });
    }
    return NextResponse.json({ events: TEMP_EVENTS });
  } catch {
    return NextResponse.json({ events: TEMP_EVENTS });
  }
}
