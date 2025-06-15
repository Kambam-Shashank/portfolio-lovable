
import { createClient } from "@supabase/supabase-js";

// TODO: Replace the following with your own Supabase project URL and anon key.
// You can find them in your Supabase project settings.
const SUPABASE_URL = "https://your-project-id.supabase.co";
const SUPABASE_ANON_KEY = "your-anon-key";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
