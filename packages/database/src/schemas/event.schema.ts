import mongoose, { Schema } from 'mongoose';

const locationSchema = new Schema({
  venue: String,
  address: String,
  city: String,
  state: String,
  postcode: String,
  country: String,
  lat: Number,
  lng: Number,
}, { _id: false });

const eventSchema = new Schema({
  externalId: String,
  source: { type: String, required: true, enum: ['eventbrite', 'humanitix', 'timeout', 'facebook'] },
  title: { type: String, required: true },
  description: String,
  url: String,
  imageUrl: String,
  startDate: { type: Date, required: true },
  endDate: Date,
  location: locationSchema,
  status: { type: String, default: 'active', enum: ['draft', 'active', 'cancelled', 'completed'] },
  price: String,
  isFree: Boolean,
  categories: [String],
  organizer: String,
  rawData: Schema.Types.Mixed,
}, { timestamps: true });

eventSchema.index({ source: 1, externalId: 1 }, { unique: true });
eventSchema.index({ startDate: 1 });
eventSchema.index({ status: 1 });

export const EventSchema = eventSchema;
