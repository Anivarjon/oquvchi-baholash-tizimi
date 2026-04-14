export async function POST(req: Request) {
  try {
    const result = await req.json()
    
    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const adminChatId = process.env.TELEGRAM_ADMIN_CHAT_ID

    if (!botToken || !adminChatId) {
      return Response.json(
        { error: "Telegram sozlamalari topilmadi" },
        { status: 500 }
      )
    }

    const gradeEmoji = result.grade >= 4 ? '🟢' : result.grade >= 3 ? '🟡' : '🔴'
    const starsEmoji = '⭐'.repeat(result.grade)

    const message = `
📚 *YANGI ISH TEKSHIRILDI*

👤 *O'quvchi:* ${result.studentName}
📖 *Fan:* ${result.subject}
📝 *Mavzu:* ${result.topic}
📋 *Ish turi:* ${result.workType}

${gradeEmoji} *Baho:* ${result.grade}/${result.maxGrade} ${starsEmoji}

💬 *Umumiy baho:*
${result.feedback}

${result.mistakes && result.mistakes.length > 0 ? `❌ *Kamchiliklar:*
${result.mistakes.map((m: string) => `• ${m}`).join('\n')}` : ''}

${result.recommendations && result.recommendations.length > 0 ? `💡 *Tavsiyalar:*
${result.recommendations.map((r: string) => `• ${r}`).join('\n')}` : ''}

🕐 *Vaqt:* ${new Date(result.timestamp).toLocaleString('uz-UZ')}
    `.trim()

    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: adminChatId,
          text: message,
          parse_mode: 'Markdown'
        })
      }
    )

    if (!response.ok) {
      const error = await response.json()
      console.error('Telegram API Error:', error)
      throw new Error('Telegram API error')
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error('Telegram Admin Error:', error)
    return Response.json(
      { error: "Xabar yuborishda xatolik" },
      { status: 500 }
    )
  }
}
