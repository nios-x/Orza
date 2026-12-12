/**
 * The site's visitor count, kept in Redis through Upstash's REST API. It is a
 * plain fetch, so it needs no client library and runs anywhere.
 *
 * Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN, or REDIS_URL
 * (redis://default:<token>@<host>:6379), which holds both. With neither,
 * counting is off and nothing is shown.
 */

const KEY = "orza:visitors"

function redisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (url && token) return { url, token }

  const connection = process.env.REDIS_URL
  if (!connection) return null
  try {
    // Upstash serves REST on the same host, and the password is the REST token.
    const { hostname, password } = new URL(connection)
    return hostname && password ? { url: `https://${hostname}`, token: decodeURIComponent(password) } : null
  } catch {
    return null
  }
}

async function command(...args: (string | number)[]) {
  const redis = redisConfig()
  if (!redis) throw new Error("Redis is not configured")
  const response = await fetch(redis.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${redis.token}` },
    body: JSON.stringify(args),
    cache: "no-store",
    signal: AbortSignal.timeout(3000),
  })
  if (!response.ok) throw new Error(`Redis ${args[0]} failed with ${response.status}`)
  const { result } = (await response.json()) as { result: unknown }
  return result
}

export function visitorsEnabled() {
  return redisConfig() !== null
}

/** Counts one more visitor and returns the new total. */
export async function addVisitor() {
  return Number(await command("INCR", KEY))
}

/** The total, without counting anyone. */
export async function getVisitors() {
  return Number((await command("GET", KEY)) ?? 0)
}
