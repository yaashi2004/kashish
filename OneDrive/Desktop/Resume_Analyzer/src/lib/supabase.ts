import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Temporary fallback for development
let supabase: any;

if (!supabaseUrl || !supabaseAnonKey) {
  // console.warn('⚠️ Supabase environment variables not found. Using mock data for development.');
  
  // Create a mock Supabase client for development
  supabase = {
    auth: {
      signInWithPassword: async () => ({ data: null, error: { message: 'Please configure Supabase credentials' } }),
      signUp: async () => ({ data: null, error: { message: 'Please configure Supabase credentials' } }),
      signOut: async () => ({ error: null }),
      getSession: async () => ({ data: { session: null } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } })
    },
    from: () => ({
      select: () => ({ eq: () => ({ order: () => Promise.resolve({ data: [], error: null }) }) }),
      insert: () => Promise.resolve({ error: { message: 'Please configure Supabase credentials' } }),
      delete: () => ({ eq: () => Promise.resolve({ error: null }) })
    }),
    storage: {
      from: () => ({
        upload: () => Promise.resolve({ error: { message: 'Please configure Supabase credentials' } }),
        getPublicUrl: () => ({ data: { publicUrl: '' } }),
        remove: () => Promise.resolve({ error: null })
      })
    }
  };
} else {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export { supabase };
