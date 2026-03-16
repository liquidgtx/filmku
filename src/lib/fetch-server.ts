/**
 * Server-side fetch helper for use in generateMetadata / Server Components.
 * Uses native fetch (not axios) so it works without client-side JS.
 * Calls the external API directly (server-to-server, no proxy needed).
 */

const BASE_URL = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_BASE_URL || "";
const API_KEY = process.env.API_KEY || process.env.NEXT_PUBLIC_API_KEY || "";

export async function fetchServer<T = any>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      next: { revalidate: 300 }, // cache for 5 minutes
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
