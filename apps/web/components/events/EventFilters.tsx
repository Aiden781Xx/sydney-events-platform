'use client';

interface EventFiltersProps {
  filters: { source?: string; dateFrom?: string; dateTo?: string };
  onChange: (filters: { source?: string; dateFrom?: string; dateTo?: string }) => void;
}

const SOURCES = [
  { value: '', label: 'All sources' },
  { value: 'eventbrite', label: 'Eventbrite' },
  { value: 'humanitix', label: 'Humanitix' },
  { value: 'timeout', label: 'Timeout' },
  { value: 'facebook', label: 'Facebook' },
];

export function EventFilters({ filters, onChange }: EventFiltersProps) {
  return (
    <div className="flex flex-wrap gap-4 items-center">
      <select
        value={filters.source || ''}
        onChange={(e) => onChange({ ...filters, source: e.target.value || undefined })}
        className="border rounded-lg px-3 py-2"
      >
        {SOURCES.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
      <input
        type="date"
        value={filters.dateFrom || ''}
        onChange={(e) => onChange({ ...filters, dateFrom: e.target.value || undefined })}
        className="border rounded-lg px-3 py-2"
        placeholder="From"
      />
      <input
        type="date"
        value={filters.dateTo || ''}
        onChange={(e) => onChange({ ...filters, dateTo: e.target.value || undefined })}
        className="border rounded-lg px-3 py-2"
        placeholder="To"
      />
    </div>
  );
}
