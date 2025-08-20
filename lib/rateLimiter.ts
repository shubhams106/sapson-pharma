import { redis } from "./redis";

const LIMIT = 2; // max 3 requests
const WINDOW = 600; // per 60 seconds

export async function rateLimit(ip: string, ua: string) {
  const identifier = `${ip}:${ua}`;
  const key = `ratelimit:${identifier}`;
  // const key = `ratelimit:${ip}`;

  const tx = redis.multi();
  tx.incr(key);
  tx.expire(key, WINDOW);
  const [count] = await tx.exec<[number, "OK"]>();

  if (count > LIMIT) {
    return false; // blocked
  }
  return true; // allowed
}
