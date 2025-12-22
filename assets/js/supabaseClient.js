(function () {
  const SUPABASE_URL = 'https://cbnwekzbcxbmeevdjgoq.supabase.co';
  const SUPABASE_ANON_KEY =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNibndla3piY3hibWVldmRqZ29xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzI0NDMwNTEsImV4cCI6MjA0ODAxOTA1MX0.R1KoGInR7ZlAiAAWHxaOicNY-0EA-wK07JvEwdz6xdU';

  let supabaseClient = null;

  window.getSupabaseClient = function () {
    try {
      if (!window.supabase || typeof window.supabase.createClient !== 'function') {
        console.error('Supabase library is not loaded. Ensure the Supabase CDN script is included before supabaseClient.js');
        return null;
      }

      if (!supabaseClient) {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      }

      return supabaseClient;
    } catch (error) {
      console.error('Error initializing Supabase client:', error);
      return null;
    }
  };
})();
