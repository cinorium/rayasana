import "server-only";

import { createClient } from "@supabase/supabase-js";
import { requireSupabasePublicConfig } from "./env";

/**
 * Privileged server-only Supabase client using SUPABASE_SERVICE_ROLE_KEY.
 *
 * SECURITY:
 * - Guarded by `import "server-only"` so it cannot be bundled into client code.
 * - Bypasses RLS — call ONLY after verifying caller authorization (e.g., admin role)
 *   or inside trusted server-side webhooks/jobs.
 */
export function createAdminClient() {
  const { url } = requireSupabasePublicConfig();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!serviceRoleKey) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY is missing. Admin operations require server-side configuration."
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
