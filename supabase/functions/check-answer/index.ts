import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { image, subject, workType, grade } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const gradeNum = parseInt(grade) || 5;
    const age = gradeNum + 6;

    const isWritingSubject = ["Ona tili", "Adabiyot", "Ingliz tili"].includes(subject);

    const writingCriteria = isWritingSubject ? `
YOZUV TEKSHIRUVI MEZONLARI (xalqaro standartlarga asosan):
- Imlo xatolari: ${gradeNum <= 4 ? "1-2 xato = 5 ball, 3-4 xato = 4 ball, 5-6 xato = 3 ball, 7-8 xato = 2 ball, 9+ xato = 1 ball" : "0-1 xato = 5 ball, 2-3 xato = 4 ball, 4-5 xato = 3 ball, 6-7 xato = 2 ball, 8+ xato = 1 ball"}
- Grammatik xatolar: har bir grammatik xato uchun 0.5 ball kamaytiriladi
- Tinish belgilari: har 2 ta tinish belgisi xatosi uchun 0.5 ball kamaytiriladi
- Yozuv uslubi va chiroyliligi: ${gradeNum <= 4 ? "harflar shakli, qator saqlash, tozalik" : "orfografiya, uslubiy yaxlitlik, matn tuzilishi"}
- Yosh normasiga mosligi: ${gradeNum}-sinf (${age} yosh) o'quvchisi uchun kutilgan daraja
` : "";

    const systemPrompt = `Sen tajribali o'qituvchisan. O'quvchining javob rasmini tahlil qilasan.
Faqat O'ZBEK TILIDA javob ber.

O'quvchi ma'lumotlari:
- Sinf: ${gradeNum}-sinf (${age} yosh)
- Fan: ${subject}
- Ish turi: ${workType}

BAHOLASH MEZONLARI (xalqaro standartlar - CEFR, Common Core, Cambridge asosida):
${gradeNum <= 4 ? `Boshlang'ich sinf (${gradeNum}-sinf):
- 5 ball: Barcha topshiriqlar to'g'ri, yozuv toza, tushunish mukammal
- 4 ball: 1-2 kichik xato, umuman yaxshi natija
- 3 ball: 3-4 xato, asosiy tushunchalar o'zlashtirilgan
- 2 ball: Ko'p xatolar, tushunish qisman
- 1 ball: Juda ko'p xatolar, tushunish juda past` :
gradeNum <= 7 ? `O'rta sinf (${gradeNum}-sinf):
- 5 ball: To'liq to'g'ri, chuqur tushunish, mantiqiy yechim
- 4 ball: Asosan to'g'ri, 1-2 kichik xato
- 3 ball: O'rtacha, 3-5 xato, asosiy g'oyalar tushunilgan
- 2 ball: Ko'p xatolar, yuzaki tushunish
- 1 ball: Juda past, asosiy tushunchalar o'zlashtirilmagan` :
`Yuqori sinf (${gradeNum}-sinf):
- 5 ball: Mukammal, analitik yondashuv, xatosiz
- 4 ball: Yaxshi, 1-2 kichik xato, yaxshi tahlil
- 3 ball: O'rtacha, bir necha xato, tahlil qisman
- 2 ball: Past, ko'p xatolar, tahlil yo'q
- 1 ball: Juda past, asosiy bilimlar yo'q`}
${writingCriteria}
Javobni quyidagi formatda ber:
- grade: 5 ballik tizimda baho (faqat raqam)
- correct: To'g'ri javoblar haqida qisqa izoh
- errors: Xatolar haqida izoh (har bir xatoni alohida ko'rsat)
- recommendations: O'quvchiga tavsiyalar (yosh va sinfga mos)
- weaknesses: Kamchiliklar tahlili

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
              { type: "text", text: `Bu ${gradeNum}-sinf o'quvchisining ${subject} fanidan ${workType}. Iltimos, javobni tekshiring va ${gradeNum}-sinf (${age} yosh) darajasiga mos baho qo'ying.` },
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
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Kredit tugadi. Iltimos, balansni to'ldiring." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI xatolik: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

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
