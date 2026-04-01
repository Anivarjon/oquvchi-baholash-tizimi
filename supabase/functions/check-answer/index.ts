import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { image, subject, workType } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = `Sen tajribali o'qituvchisan. O'quvchining javob rasmini tahlil qilasan.
Faqat O'ZBEK TILIDA javob ber.
Javobni quyidagi formatda ber (har bir maydon alohida):
- grade: 5 ballik tizimda baho (faqat raqam)
- correct: To'g'ri javoblar haqida qisqa izoh
- errors: Xatolar haqida izoh
- recommendations: O'quvchiga tavsiyalar
- weaknesses: Kamchiliklar tahlili

Fan: ${subject}
Ish turi: ${workType}

Javobni JSON formatida ber: {"grade": "5", "correct": "...", "errors": "...", "recommendations": "...", "weaknesses": "..."}`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: [
              { type: "text", text: `Bu ${subject} fanidan ${workType}. Iltimos, javobni tekshiring va baho qo'ying.` },
              { type: "image_url", image_url: { url: image } },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const t = await response.text();
      console.error("AI error:", response.status, t);
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit. Biroz kuting." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI xatolik: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    // Parse JSON from response
    let result;
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      result = jsonMatch ? JSON.parse(jsonMatch[0]) : {
        grade: "—",
        correct: content,
        errors: "",
        recommendations: "",
        weaknesses: "",
      };
    } catch {
      result = {
        grade: "—",
        correct: content,
        errors: "",
        recommendations: "",
        weaknesses: "",
      };
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("check-answer error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Noma'lum xatolik" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
