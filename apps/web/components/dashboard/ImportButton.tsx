'use client';

interface ImportButtonProps {
  onImport: () => void;
}

export function ImportButton({ onImport }: ImportButtonProps) {
  return (
    <button
      onClick={onImport}
      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
      title="Refresh events (run scraper manually to import new events)"
    >
      Refresh Events
    </button>
  );
}
