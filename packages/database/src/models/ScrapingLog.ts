import mongoose, { Schema } from 'mongoose';

const scrapingLogSchema = new Schema({
  source: { type: String, required: true },
  runAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['success', 'partial', 'failed'] },
  eventsFound: Number,
  eventsCreated: Number,
  eventsUpdated: Number,
  errors: [String],
  durationMs: Number,
}, { timestamps: true });

export const ScrapingLogModel = mongoose.models.ScrapingLog || mongoose.model('ScrapingLog', scrapingLogSchema);
