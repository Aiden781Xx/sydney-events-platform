import type { Event } from './event.types';

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface EventsListResponse {
  events: Event[];
  total: number;
  page: number;
  limit: number;
}

export interface TicketRequestInput {
  eventId: string;
  email: string;
  name: string;
  message?: string;
}

export interface TicketRequest {
  id: string;
  eventId: string;
  email: string;
  name: string;
  message?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
}
