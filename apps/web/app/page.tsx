import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-4">Sydney Events</h1>
      <p className="text-gray-600 mb-8">Discover the best events across Sydney</p>
      <div className="flex gap-4">
        <Link
          href="/events"
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Browse Events
        </Link>
        <Link
          href="/login"
          className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Admin Login
        </Link>
      </div>
    </main>
  );
}
