/* ========================================
   毛食堂 MAO SHOKUDO - Supabase Config
   ======================================== */

const SUPABASE_CONFIG = {
  url: 'https://rjgnvkstjojnllyxfirp.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqZ252a3N0am9qbmxseXhmaXJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU2NDQ1NjMsImV4cCI6MjEwMTIyMDU2M30.xEADjiUdjWnOOjovHMe7fFCl3Jj2jAqoXgus_T1bQnM'
};

const { createClient } = window.supabase;
const supabaseClient = createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
