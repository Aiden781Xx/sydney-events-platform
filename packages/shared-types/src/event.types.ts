export type EventStatus = 'draft' | 'active' | 'cancelled' | 'completed';

export interface EventLocation {
  venue?: string;
  address?: string;
  city?: string;
  state?: string;
  postcode?: string;
  country?: string;
  lat?: number;
  lng?: number;
}

export interface Event {
  id: string;
  externalId?: string;
  source: 'eventbrite' | 'humanitix' | 'timeout' | 'facebook';
  title: string;
  description?: string;
  url?: string;
  imageUrl?: string;
  startDate: Date;
  endDate?: Date;
  location?: EventLocation;
  status: EventStatus;
  price?: string;
  isFree?: boolean;
  categories?: string[];
  organizer?: string;
  rawData?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface EventCreateInput {
  externalId?: string;
  source: Event['source'];
  title: string;
  description?: string;
  url?: string;
  imageUrl?: string;
  startDate: Date;
  endDate?: Date;
  location?: EventLocation;
  status?: EventStatus;
  price?: string;
  isFree?: boolean;
  categories?: string[];
  organizer?: string;
  rawData?: Record<string, unknown>;
}
