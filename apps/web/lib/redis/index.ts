import Redis from "ioredis";
import { env } from "@/env.mjs";

let redis: Redis | null = null;

export function getRedis() {
  if (!redis) {
    redis = new Redis(env.REDIS_URL, {
      maxRetriesPerRequest: 2,
      enableAutoPipelining: true,
    });
  }
  return redis;
}

export async function disconnectRedis() {
  if (redis) {
    await redis.quit();
    redis = null;
  }
}

