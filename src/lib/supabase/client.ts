"use client";

import { createBrowserClient } from "@supabase/ssr";
import { requireSupabasePublicConfig } from "./env";

/**
 * Creates a browser-side Supabase client using only public anon credentials.
 * All data access is strictly enforced by Postgres Row Level Security (RLS).
 */
export function createClient() {
  const { url, anonKey } = requireSupabasePublicConfig();
  return createBrowserClient(url, anonKey);
}
