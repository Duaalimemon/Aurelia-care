import { createClient } from '@supabase/supabase-js';

// Keep credentials in .env.local; never expose a service-role key in the browser.
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const supabase = url && anonKey ? createClient(url, anonKey) : null;
export const backendConfigured = Boolean(supabase);
