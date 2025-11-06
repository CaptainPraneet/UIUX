import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.56.0";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface Profile {
  id: string;
  email: string;
  display_name: string;
  email_notifications: boolean;
  daily_reminder_time: string;
  timezone: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Starting daily reminder process...");

    // Fetch users who have email notifications enabled
    const { data: profiles, error: profilesError } = await supabase
      .from('profiles')
      .select('*')
      .eq('email_notifications', true);

    if (profilesError) {
      console.error("Error fetching profiles:", profilesError);
      throw profilesError;
    }

    console.log(`Found ${profiles?.length || 0} users with notifications enabled`);

    if (!profiles || profiles.length === 0) {
      return new Response(JSON.stringify({ message: "No users with notifications enabled" }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const emailPromises = profiles.map(async (profile: Profile) => {
      try {
        // Get user's recent activity (problems solved in last week)
        const { data: recentProblems, error: problemsError } = await supabase
          .from('problems')
          .select('*')
          .eq('user_id', profile.id)
          .gte('date', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
          .order('date', { ascending: false });

        if (problemsError) {
          console.error(`Error fetching problems for user ${profile.id}:`, problemsError);
          return;
        }

        const solvedThisWeek = recentProblems?.filter(p => p.solved).length || 0;
        const totalThisWeek = recentProblems?.length || 0;

        // Send personalized reminder email
        const emailResponse = await resend.emails.send({
          from: "LeetCode Tracker <noreply@resend.dev>",
          to: [profile.email],
          subject: "🎯 Daily LeetCode Reminder - Keep the streak going!",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <h1 style="color: #2563eb; text-align: center;">🎯 Daily LeetCode Reminder</h1>
              
              <p>Hello ${profile.display_name || 'LeetCode enthusiast'}!</p>
              
              <p>Time for your daily coding practice! 💪</p>
              
              <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #1f2937; margin-top: 0;">📊 Your Week So Far:</h3>
                <p><strong>Problems solved:</strong> ${solvedThisWeek} out of ${totalThisWeek}</p>
                ${solvedThisWeek > 0 ? 
                  `<p style="color: #059669;">🔥 Great progress! Keep it up!</p>` : 
                  `<p style="color: #dc2626;">💡 Ready to start your coding journey today?</p>`
                }
              </div>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${supabaseUrl.replace('supabase.co', 'lovable.com')}" 
                   style="background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
                  Start Coding Now →
                </a>
              </div>
              
              <div style="background: #eff6ff; padding: 15px; border-radius: 6px; margin: 20px 0;">
                <h4 style="color: #1e40af; margin-top: 0;">💡 Daily Tip:</h4>
                <p style="margin-bottom: 0;">Remember to focus on understanding the problem thoroughly before coding. Draw it out, think about edge cases, and then implement!</p>
              </div>
              
              <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
              
              <p style="font-size: 12px; color: #6b7280; text-align: center;">
                You're receiving this because you enabled daily reminders in your LeetCode Tracker settings.
                <br>Keep pushing your limits! 🚀
              </p>
            </div>
          `,
        });

        console.log(`Email sent to ${profile.email}:`, emailResponse);
        return emailResponse;
      } catch (error) {
        console.error(`Failed to send email to ${profile.email}:`, error);
        return null;
      }
    });

    const results = await Promise.allSettled(emailPromises);
    const successful = results.filter(r => r.status === 'fulfilled' && r.value !== null).length;
    const failed = results.length - successful;

    console.log(`Daily reminders sent: ${successful} successful, ${failed} failed`);

    return new Response(JSON.stringify({ 
      message: `Daily reminders processed`,
      successful,
      failed,
      total: profiles.length 
    }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });

  } catch (error: any) {
    console.error("Error in send-daily-reminder function:", error);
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