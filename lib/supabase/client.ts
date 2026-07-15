import { createBrowserClient } from "@supabase/ssr"

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    // During static page generation, env vars may not be available.
    // Return a client with placeholder values — it won't make real requests,
    // but prevents the build from crashing.
    return createBrowserClient(
      "https://placeholder.supabase.co",
      "placeholder-anon-key"
    )
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}
