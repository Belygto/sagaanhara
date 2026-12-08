import { createClient } from '@supabase/supabase-js';

let supabaseInstance: ReturnType<typeof createClient> | null = null;

export function getSupabase() {
  if (!supabaseInstance) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://puvuiyoduktczooyawbr.supabase.co';
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB1dnVpb2R1dWt0Y3pvb2phd2JyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2OTUyODQsImV4cCI6MjExMjI3MTI4NH0.hLLaX0vmDciN4HuCli3zIah4-PlacYqSga4wD0oac4A';
    supabaseInstance = createClient(url, key);
  }
  return supabaseInstance;
}