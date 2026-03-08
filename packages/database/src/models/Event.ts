import mongoose from 'mongoose';
import { EventSchema } from '../schemas/event.schema';

export const EventModel = mongoose.models.Event || mongoose.model('Event', EventSchema);
