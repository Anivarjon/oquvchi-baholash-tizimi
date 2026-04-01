import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { username, message } = await req.json();

    const TELEGRAM_BOT_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN");
    if (!TELEGRAM_BOT_TOKEN) throw new Error("TELEGRAM_BOT_TOKEN is not configured");

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const cleanUsername = username.replace(/^@/, "").toLowerCase();

    // Step 1: Poll getUpdates to find new users and save them
    const updatesRes = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates?limit=100`
    );
    const updatesData = await updatesRes.json();

    if (updatesData.ok && updatesData.result?.length > 0) {
      for (const update of updatesData.result) {
        const chat = update.message?.chat;
        if (chat && chat.type === "private") {
          const uname = (chat.username || "").toLowerCase();
          if (uname) {
            await supabase.from("telegram_users").upsert(
              {
                chat_id: chat.id,
                username: uname,
                first_name: chat.first_name || null,
              },
              { onConflict: "chat_id" }
            );
          }
        }
      }
    }

    // Step 2: Look up chat_id by username
    const { data: user, error: lookupErr } = await supabase
      .from("telegram_users")
      .select("chat_id")
      .eq("username", cleanUsername)
      .maybeSingle();

    if (lookupErr) throw lookupErr;

    if (!user) {
      throw new Error(
        `"@${cleanUsername}" topilmadi. Ota-ona avval Telegram botga /start yuborishi kerak!`
      );
    }

    // Step 3: Send message using chat_id
    const telegramRes = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: user.chat_id,
          text: message,
          parse_mode: "Markdown",
        }),
      }
    );

    const result = await telegramRes.json();
    if (!result.ok) {
      console.error("Telegram error:", result);
      throw new Error(`Telegram xatolik: ${result.description}`);
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("send-telegram error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Noma'lum xatolik" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
