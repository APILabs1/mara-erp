import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { MODO_DEMO, SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "../config";

// null en modo demostración.
const supabase: SupabaseClient | null = MODO_DEMO
  ? null
  : createClient(SUPABASE_URL!, SUPABASE_PUBLISHABLE_KEY!);

export default supabase;
