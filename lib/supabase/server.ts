import { createClient } from "@supabase/supabase-js";

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  return { url, key };
}

export function createServerClient() {
  const { url, key } = getSupabaseConfig();

  if (!url || !key) {
    return null;
  }

  return createClient(url, key);
}
