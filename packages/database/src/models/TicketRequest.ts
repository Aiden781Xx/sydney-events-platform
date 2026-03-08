import mongoose, { Schema } from 'mongoose';

const ticketRequestSchema = new Schema({
  // Keep as string so ticket requests work with temp events (no Mongo ObjectId)
  eventId: { type: String, required: true },
  // Optional reference when event exists in DB
  eventRef: { type: Schema.Types.ObjectId, ref: 'Event', required: false },
  email: { type: String, required: true },
  name: { type: String, required: true },
  message: String,
  status: { type: String, default: 'pending', enum: ['pending', 'approved', 'rejected'] },
}, { timestamps: true });

export const TicketRequestModel = mongoose.models.TicketRequest || mongoose.model('TicketRequest', ticketRequestSchema);
