import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://lvgegpnpknjymxrglivi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx2Z2VncG5wa25qeW14cmdsaXZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzg2MDg1MDcsImV4cCI6MjA1NDE4NDUwN30.5vXSD2G0YdmuxDR0Yxfs4nbK4OM0I5qbSMSZV01UvSw";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
// import { createClient } from "@supabase/supabase-js";
// export const supabaseUrl = "https://lvgegpnpknjymxrglivi.supabase.co";
// const supabaseKey =
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx2Z2VncG5wa25qeW14cmdsaXZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzg2MDg1MDcsImV4cCI6MjA1NDE4NDUwN30.5vXSD2G0YdmuxDR0Yxfs4nbK4OM0I5qbSMSZV01UvSw";
// const supabase = createClient(supabaseUrl, supabaseKey, {
//   auth: {
//     autoRefreshToken: true,
//     persistSession: true,
//   },
// });
// export const adminAuthClient = supabase.auth.admin;

// export default supabase;
