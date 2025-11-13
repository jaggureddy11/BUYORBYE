import "next-auth";
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user?: DefaultSession["user"] & {
      id: string;
      role: string;
      avatarUrl?: string | null;
    };
  }

  interface User {
    role: string;
    avatarUrl?: string | null;
  }
}

