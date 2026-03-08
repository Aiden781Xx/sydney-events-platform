'use client';

import type { Event } from '@sydney-events/shared-types';
import { StatusBadge } from './StatusBadge';

interface DataTableProps {
  events: (Event & { _id?: string })[];
  loading?: boolean;
  onSelectEvent: (id: string) => void;
}

export function DataTable({ events, loading, onSelectEvent }: DataTableProps) {
  if (loading) {
    return (
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4">Title</th>
              <th className="text-left p-4">Source</th>
              <th className="text-left p-4">Date</th>
              <th className="text-left p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-t animate-pulse">
                <td className="p-4"><div className="h-4 bg-gray-200 rounded w-48" /></td>
                <td className="p-4"><div className="h-4 bg-gray-200 rounded w-20" /></td>
                <td className="p-4"><div className="h-4 bg-gray-200 rounded w-24" /></td>
                <td className="p-4"><div className="h-4 bg-gray-200 rounded w-16" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="border rounded-lg overflow-hidden bg-white">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="text-left p-4 font-medium">Title</th>
            <th className="text-left p-4 font-medium">Source</th>
            <th className="text-left p-4 font-medium">Date</th>
            <th className="text-left p-4 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => {
            const id = event.id || (event as { _id?: string })._id?.toString();
            return (
              <tr
                key={id}
                className="border-t hover:bg-gray-50 cursor-pointer"
                onClick={() => id && onSelectEvent(id)}
              >
                <td className="p-4 font-medium">{event.title}</td>
                <td className="p-4 capitalize">{event.source}</td>
                <td className="p-4">
                  {new Date(event.startDate).toLocaleDateString('en-AU')}
                </td>
                <td className="p-4">
                  <StatusBadge status={event.status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
