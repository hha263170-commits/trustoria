import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || 'https://lebpghjkkpusqrusgrnp.supabase.co';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlYnBnaGpra3B1c3FydXNncm5wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI4NjQzMDAsImV4cCI6MjA5ODQ0MDMwMH0.uYjxoNNNPfw9Hx3QKqCnodLhegZHrqABmT6GASpOZnc';

// Service role key untuk server-side operations (write access)
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

// Client untuk operasi publik (read access)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin client untuk server-side operations dengan service role
export const supabaseAdmin = createClient(
  supabaseUrl, 
  supabaseServiceKey || supabaseAnonKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);
