'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { subjects, getWorkTypeName, type WorkType } from '@/lib/store'
import { ArrowLeft } from 'lucide-react'

function FanlarContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const workType = searchParams.get('ish') as WorkType

  if (!workType) {
    router.push('/ish-turlari')
    return null
  }

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => router.push('/ish-turlari')}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Fanni tanlang</h1>
            <p className="text-sm text-muted-foreground">
              {getWorkTypeName(workType)} uchun fanni belgilang
            </p>
          </div>
        </div>

        {/* Subject Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {subjects.map((subject) => (
            <Card
              key={subject.id}
              className="group cursor-pointer p-6 bg-card border-border hover:border-primary/50 hover:bg-card/80 transition-all duration-200"
              onClick={() => router.push(`/mavzular?ish=${workType}&fan=${subject.id}`)}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <span className="text-4xl">{subject.icon}</span>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {subject.name}
                </h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}

export default function FanlarPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Yuklanmoqda...</div>
      </div>
    }>
      <FanlarContent />
    </Suspense>
  )
}
