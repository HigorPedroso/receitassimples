import NextAuth, { DefaultSession, NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

// Extend the built-in session types
declare module 'next-auth' {
  interface Session extends DefaultSession {
    user: {
      id: string;
      role: string;
      avatar: string | null;
    } & DefaultSession['user']
  }
  interface User {
    role: string;
    avatar: string | null;
  }
}

// Create a single PrismaClient instance
// Initialize PrismaClient without explicit connection config
const prisma = new PrismaClient();

const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        try {
          if (!credentials?.email || !credentials?.password) {
            throw new Error('Missing credentials');
          }

          const author = await prisma.author.findUnique({
            where: { 
              email: credentials.email 
            },
            select: {
              id: true,
              email: true,
              name: true,
              password: true,
              role: true,
              status: true,
              avatar: true
            }
          });

          if (!author) {
            throw new Error('User not found');
          }

          if (author.status !== 'active') {
            throw new Error('User is not active');
          }

          const isPasswordValid = await bcrypt.compare(credentials.password, author.password);

          if (!isPasswordValid) {
            throw new Error('Invalid password');
          }

          return {
            id: author.id.toString(),
            email: author.email,
            name: author.name,
            role: author.role,
            avatar: author.avatar
          };
        } catch (error) {
          console.error('Auth error:', error);
          return null;
        }
      }
    })
  ],
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.avatar = user.avatar;
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.avatar = token.avatar as string | null;
      }
      return session;
    }
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };