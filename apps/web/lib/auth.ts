import type { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { connectDB, UserModel } from '@sydney-events/database';

const googleId = process.env.GOOGLE_CLIENT_ID || 'dummy';
const googleSecret = process.env.GOOGLE_CLIENT_SECRET || 'dummy';
const adminEmails = (process.env.ADMIN_EMAILS || '')
  .split(',')
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

export const authOptions: NextAuthOptions = {
  providers: [
    ...(googleId && googleId !== 'dummy' && googleSecret !== 'dummy'
      ? [
          GoogleProvider({
            clientId: googleId,
            clientSecret: googleSecret,
          }),
        ]
      : []),
  ],
  callbacks: {
    async signIn({ user }) {
      try {
        await connectDB();
        const email = (user.email || '').toLowerCase();
        const shouldBeAdmin = adminEmails.includes(email);
        const existing = await UserModel.findOne({ email });
        if (!existing) {
          await UserModel.create({
            email,
            name: user.name,
            image: user.image,
            role: shouldBeAdmin ? 'admin' : 'viewer',
          });
        } else if (shouldBeAdmin && existing.role !== 'admin') {
          await UserModel.updateOne({ email }, { $set: { role: 'admin' } });
        }
      } catch {
        // Allow sign-in even if DB fails (session won't have role)
      }
      return true;
    },
    async session({ session }) {
      if (session?.user?.email) {
        try {
          await connectDB();
          const dbUser = await UserModel.findOne({ email: session.user.email });
          if (dbUser) {
            (session.user as { role?: string }).role = dbUser.role;
            (session.user as { id?: string }).id = dbUser._id.toString();
          }
        } catch {
          // Session continues without DB user data
        }
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || 'dev-secret',
};
