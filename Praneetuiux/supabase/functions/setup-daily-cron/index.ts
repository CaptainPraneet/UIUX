import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.56.0";

const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Setting up daily cron job for email reminders...");

    // Enable required extensions
    await supabase.rpc('extensions', { action: 'enable', name: 'pg_cron' });
    await supabase.rpc('extensions', { action: 'enable', name: 'pg_net' });

    // Create the cron job to run daily at 9 AM UTC
    const cronJobSql = `
      SELECT cron.schedule(
        'daily-leetcode-reminder',
        '0 9 * * *',
        $$
        SELECT
          net.http_post(
            url:='${supabaseUrl}/functions/v1/send-daily-reminder',
            headers:='{"Content-Type": "application/json", "Authorization": "Bearer ${Deno.env.get("SUPABASE_ANON_KEY")}"}'::jsonb,
            body:='{"trigger": "cron"}'::jsonb
          ) as request_id;
        $$
      );
    `;

    const { data, error } = await supabase.rpc('exec_sql', { sql: cronJobSql });

    if (error) {
      console.error("Error setting up cron job:", error);
      throw error;
    }

    console.log("Cron job setup successful:", data);

    return new Response(JSON.stringify({ 
      message: "Daily reminder cron job setup successfully",
      schedule: "Daily at 9:00 AM UTC",
      data 
    }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });

  } catch (error: any) {
    console.error("Error in setup-daily-cron function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);