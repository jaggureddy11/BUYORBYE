"use server";

import { MeiliSearch } from "meilisearch";
import { env } from "../../env.mjs";

let client: MeiliSearch | null = null;

export function getSearchClient() {
  if (client) return client;

  if (!env.MEILISEARCH_HOST || !env.MEILISEARCH_API_KEY) {
    return null;
  }

  client = new MeiliSearch({
    host: env.MEILISEARCH_HOST,
    apiKey: env.MEILISEARCH_API_KEY,
  });

  return client;
}

