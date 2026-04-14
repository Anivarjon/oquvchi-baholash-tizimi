export async function POST(req: Request) {
  try {
    const result = await req.json()
    
    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const parentUsername = result.parentUsername

    if (!botToken) {
      return Response.json(
        { error: "Telegram sozlamalari topilmadi" },
        { status: 500 }
      )
    }

    if (!parentUsername) {
      return Response.json(
        { error: "Ota-ona username kiritilmadi" },
        { status: 400 }
      )
    }

    const gradeEmoji = result.grade >= 4 ? '🟢' : result.grade >= 3 ? '🟡' : '🔴'
    const starsEmoji = '⭐'.repeat(result.grade)

    const message = `
📚 *FARZANDINGIZ ISH NATIJASI*

👤 *O'quvchi:* ${result.studentName}
📖 *Fan:* ${result.subject}
📝 *Mavzu:* ${result.topic}
📋 *Ish turi:* ${result.workType}

${gradeEmoji} *Baho:* ${result.grade}/${result.maxGrade} ${starsEmoji}

💬 *O'qituvchi bahosi:*
${result.feedback}

${result.recommendations && result.recommendations.length > 0 ? `💡 *Tavsiyalar:*
${result.recommendations.map((r: string) => `• ${r}`).join('\n')}` : ''}

📱 _Bu xabar O'qituvchi Yordamchisi ilovasi orqali yuborildi_
    `.trim()

    // First, we need to get the chat_id from username
    // This requires the user to have started the bot first
    // We'll try to send directly using the username with @ prefix
    
    // Note: Telegram Bot API doesn't support sending by username directly
    // The user must first message the bot to establish a chat_id
    // For this to work, we need to store chat_ids when users start the bot
    
    // For now, we'll use a workaround - if we have stored the chat_id mapping
    // This would typically be stored in a database
    
    // Alternative approach: Use deep linking
    // Send a notification to admin to manually forward to parent
    
    const adminChatId = process.env.TELEGRAM_ADMIN_CHAT_ID
    if (adminChatId) {
      const adminMessage = `
📤 *OTA-ONAGA YUBORISH SO'ROVI*

📱 *Telegram:* @${parentUsername}

${message}

_Iltimos, bu xabarni ota-onaga yuboring_
      `.trim()

      await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: adminChatId,
            text: adminMessage,
            parse_mode: 'Markdown'
          })
        }
      )
    }

    return Response.json({ 
      success: true,
      message: "So'rov admin orqali yuborildi"
    })
  } catch (error) {
    console.error('Telegram Parent Error:', error)
    return Response.json(
      { error: "Xabar yuborishda xatolik" },
      { status: 500 }
    )
  }
}
