// Only created when both Supabase keys are present (see Config/env.js)

import { createClient } from "@supabase/supabase-js";
import { config } from "../Config/env.js";

export const supabase = config.useSupabase
  ? createClient(config.supabaseUrl, config.supabaseSecretKey, 
    { 
        auth: { persistSession: false } 
    })

  : null;