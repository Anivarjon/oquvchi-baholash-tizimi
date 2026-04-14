'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { GraduationCap, Sparkles, CheckCircle, Send } from 'lucide-react'

export default function HomePage() {
  const router = useRouter()

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
        {/* Logo */}
        <div className="mb-8 relative">
          <div className="w-28 h-28 bg-primary/20 rounded-3xl flex items-center justify-center border border-primary/30">
            <GraduationCap className="w-14 h-14 text-primary" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-accent-foreground" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
          O&apos;qituvchi Yordamchisi
        </h1>
        
        <p className="text-lg text-muted-foreground mb-8 text-pretty max-w-md">
          AI texnologiyasi yordamida o&apos;quvchi ishlarini tez va samarali tekshiring
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 w-full">
          <div className="flex items-center gap-3 bg-card/50 backdrop-blur p-4 rounded-xl border border-border">
            <CheckCircle className="w-5 h-5 text-accent shrink-0" />
            <span className="text-sm text-foreground">Avtomatik tekshirish</span>
          </div>
          <div className="flex items-center gap-3 bg-card/50 backdrop-blur p-4 rounded-xl border border-border">
            <Sparkles className="w-5 h-5 text-primary shrink-0" />
            <span className="text-sm text-foreground">AI baholash</span>
          </div>
          <div className="flex items-center gap-3 bg-card/50 backdrop-blur p-4 rounded-xl border border-border">
            <Send className="w-5 h-5 text-accent shrink-0" />
            <span className="text-sm text-foreground">Telegram xabar</span>
          </div>
        </div>

        {/* Start Button */}
        <Button 
          size="lg" 
          className="text-lg px-12 py-6 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-105"
          onClick={() => router.push('/ish-turlari')}
        >
          Boshlash
        </Button>
      </div>
    </main>
  )
}
