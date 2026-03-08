import { connectDB, EventModel } from '../database/index.js';

export const deduplicator = {
  async upsert(
    events: Array<{
      externalId?: string;
      source: string;
      title: string;
      [key: string]: unknown;
    }>
  ): Promise<{ created: number; updated: number }> {
    await connectDB();
    let created = 0;
    let updated = 0;

    for (const ev of events) {
      const filter =
        ev.externalId && ev.source
          ? { source: ev.source, externalId: ev.externalId }
          : { source: ev.source, title: ev.title };

      const existing = await EventModel.findOne(filter);
      const doc = {
        ...ev,
        status: ev.status || 'active',
        updatedAt: new Date(),
      };

      if (existing) {
        await EventModel.updateOne(filter, { $set: doc });
        updated++;
      } else {
        await EventModel.create(doc);
        created++;
      }
    }

    return { created, updated };
  },
};
