import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

/* eslint-env node */

const shouldSkipValidation =
  !!process.env.SKIP_ENV_VALIDATION || process.env.NODE_ENV !== "production";

export const env = createEnv({
  server: {
    DATABASE_URL: z.string().url(),
    DIRECT_DATABASE_URL: z.string().url().optional(),
    REDIS_URL: z.string().url(),
    S3_ACCESS_KEY_ID: z.string(),
    S3_SECRET_ACCESS_KEY: z.string(),
    S3_BUCKET: z.string(),
    S3_REGION: z.string(),
    NEXTAUTH_SECRET: z.string(),
    MEILISEARCH_HOST: z.string().url(),
    MEILISEARCH_API_KEY: z.string(),
    GOOGLE_CLIENT_ID: z.string(),
    GOOGLE_CLIENT_SECRET: z.string(),
    NEXTAUTH_URL: z.string().url(),
  },
  client: {
    NEXT_PUBLIC_MEILISEARCH_HOST: z.string().url(),
    NEXT_PUBLIC_MEILISEARCH_SEARCH_ONLY_KEY: z.string(),
  },
  experimental__runtimeEnv: {
    NEXT_PUBLIC_MEILISEARCH_HOST: process.env.NEXT_PUBLIC_MEILISEARCH_HOST,
    NEXT_PUBLIC_MEILISEARCH_SEARCH_ONLY_KEY:
      process.env.NEXT_PUBLIC_MEILISEARCH_SEARCH_ONLY_KEY,
  },
  skipValidation: shouldSkipValidation,
  emptyStringAsUndefined: true,
});

