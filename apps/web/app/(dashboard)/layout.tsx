'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect } from 'react';
import { signOut } from 'next-auth/react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
      </div>
    );
  }

  if (!session) return null;

  const role = (session.user as { role?: string } | undefined)?.role;
  if (role && role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="max-w-md w-full text-center bg-white border rounded-lg p-6">
          <h1 className="text-xl font-bold mb-2">Access denied</h1>
          <p className="text-gray-600 mb-4">
            Your account does not have admin access.
          </p>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-gray-900 text-white p-4">
        <h2 className="text-xl font-bold mb-6">Sydney Events</h2>
        <nav className="space-y-2">
          <Link href="/dashboard" className="block py-2 px-3 rounded hover:bg-gray-800">
            Dashboard
          </Link>
          <Link href="/dashboard/events" className="block py-2 px-3 rounded hover:bg-gray-800">
            Events
          </Link>
        </nav>
        <div className="mt-8 pt-8 border-t border-gray-700">
          <p className="text-sm text-gray-400">{session.user?.email}</p>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="mt-2 text-sm text-red-400 hover:text-red-300"
          >
            Sign out
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 bg-gray-50">{children}</main>
    </div>
  );
}
