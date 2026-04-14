import { generateText } from 'ai'
import { google } from '@ai-sdk/google'

export async function POST(req: Request) {
  try {
    const { image, studentName, workType, subject, topic } = await req.json()

    if (!image || !studentName || !subject || !topic) {
      return Response.json(
        { error: "Barcha maydonlarni to'ldiring" },
        { status: 400 }
      )
    }

    if (!process.env.GOOGLE_AI_API_KEY) {
      return Response.json(
        { error: "GOOGLE_AI_API_KEY sozlanmagan" },
        { status: 500 }
      )
    }

    // Extract base64 data from data URL
    const base64Data = image.split(',')[1]
    const mimeType = image.split(';')[0].split(':')[1] || 'image/jpeg'

    const prompt = `Sen tajribali o'qituvchisan. O'quvchi "${studentName}" ning ${workType} bo'yicha javobini tekshirishingni so'rayman.

Fan: ${subject}
Mavzu: ${topic}
Ish turi: ${workType}

Rasmda o'quvchining yozma javobi ko'rsatilgan. Iltimos, quyidagilarni baholab, JSON formatida javob ber:

1. Baho: 1 dan 5 gacha (5 - a'lo, 4 - yaxshi, 3 - qoniqarli, 2 - qoniqarsiz, 1 - yomon)
2. Umumiy fikr: O'quvchi ishiga qisqa baho
3. Kamchiliklar: Topilgan xatolar ro'yxati (eng ko'pi 5 ta)
4. Tavsiyalar: O'quvchiga tavsiyalar (eng ko'pi 5 ta)

MUHIM: Faqat JSON formatida javob ber, boshqa hech narsa yozma. JSON strukturasi:
{
  "grade": <son 1-5>,
  "maxGrade": 5,
  "feedback": "<umumiy fikr>",
  "mistakes": ["<xato1>", "<xato2>"],
  "recommendations": ["<tavsiya1>", "<tavsiya2>"]
}

Agar rasmda javob aniq ko'rinmasa yoki bo'sh bo'lsa, grade: 1 qo'y va feedback da sababini yoz.`

    const result = await generateText({
      model: google('gemini-1.5-flash'),
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            { 
              type: 'image', 
              image: base64Data,
              mimeType: mimeType as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp'
            }
          ]
        }
      ],
      maxTokens: 1000
    })

    // Parse the response
    let parsedResult
    try {
      // Clean up the response - remove markdown code blocks if present
      let cleanText = result.text.trim()
      if (cleanText.startsWith('```json')) {
        cleanText = cleanText.slice(7)
      }
      if (cleanText.startsWith('```')) {
        cleanText = cleanText.slice(3)
      }
      if (cleanText.endsWith('```')) {
        cleanText = cleanText.slice(0, -3)
      }
      parsedResult = JSON.parse(cleanText.trim())
    } catch {
      // If parsing fails, create a default response
      parsedResult = {
        grade: 3,
        maxGrade: 5,
        feedback: "Javob tekshirildi. AI javobni to'liq tahlil qila olmadi.",
        mistakes: ["Javobni aniqroq yozish tavsiya etiladi"],
        recommendations: ["Yozuvni yanada aniqroq qiling", "Barcha qadamlarni ko'rsating"]
      }
    }

    return Response.json({
      grade: parsedResult.grade || 3,
      maxGrade: parsedResult.maxGrade || 5,
      feedback: parsedResult.feedback || "Tekshirildi",
      mistakes: parsedResult.mistakes || [],
      recommendations: parsedResult.recommendations || [],
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('AI Check Error:', error)
    return Response.json(
      { error: "Tekshirishda xatolik yuz berdi. Iltimos qaytadan urinib ko'ring." },
      { status: 500 }
    )
  }
}
