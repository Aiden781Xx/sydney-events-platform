export interface ScraperConfig {
  name: string;
  url: string;
  adapter: string;
  schedule: string;
}

export interface RawScrapedEvent {
  externalId?: string;
  title: string;
  description?: string;
  url?: string;
  imageUrl?: string;
  startDate: Date | string;
  endDate?: Date | string;
  location?: {
    venue?: string;
    address?: string;
    city?: string;
    state?: string;
    postcode?: string;
    country?: string;
  };
  price?: string;
  isFree?: boolean;
  categories?: string[];
  organizer?: string;
}
