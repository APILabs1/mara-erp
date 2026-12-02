// Supabase es opcional. Sin estas variables el prototipo corre en modo demostración:
// se entra eligiendo una persona de ejemplo y los datos quedan solo en este navegador.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;

// Publishable key (sb_publishable_...) from Project Settings > API Keys.
// It is safe to ship to the browser; access is enforced by Row Level Security.
export const SUPABASE_PUBLISHABLE_KEY = import.meta.env
  .VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const MODO_DEMO = !SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY;
