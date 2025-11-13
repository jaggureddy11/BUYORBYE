import NextAuth, { type NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@repo/database";
import { env } from "@/env.mjs";

export const authOptions: NextAuthConfig = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "database" as const,
  },
  pages: {
    signIn: "/auth/sign-in",
  },
  providers: [
    Google({
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session?.user) {
        session.user.id = user.id;
        session.user.role = user.role;
        session.user.avatarUrl = user.avatarUrl;
      }
      return session;
    },
    async signIn({ user, profile }) {
      if (profile && user?.id) {
        await prisma.user.update({
          where: { id: user.id },
          data: {
            avatarUrl: profile.picture ?? user.image ?? null,
            providerId: profile.sub ?? profile.id ?? null,
          },
        });
      }
      return true;
    },
  },
  events: {
    async createUser({ user }) {
      if (user?.id) {
        await prisma.user.update({
          where: { id: user.id },
          data: {
            providerId: user.email ? `${user.email}:${user.id}` : user.id,
          },
        });
      }
    },
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth(authOptions);
export const { GET, POST } = handlers;

