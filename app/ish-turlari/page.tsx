'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { workTypes } from '@/lib/store'
import { ArrowLeft, BookOpen, Home, ClipboardCheck, User, FolderKanban } from 'lucide-react'

const icons: Record<string, React.ReactNode> = {
  'sinf-ishi': <BookOpen className="w-8 h-8" />,
  'uy-ishi': <Home className="w-8 h-8" />,
  'nazorat-ishi': <ClipboardCheck className="w-8 h-8" />,
  'mustaqil-ish': <User className="w-8 h-8" />,
  'loyiha-ishi': <FolderKanban className="w-8 h-8" />,
}

export default function IshTurlariPage() {
  const router = useRouter()

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => router.push('/')}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Ish turini tanlang</h1>
            <p className="text-sm text-muted-foreground">Tekshirmoqchi bo&apos;lgan ish turini belgilang</p>
          </div>
        </div>

        {/* Work Type Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workTypes.map((workType) => (
            <Card
              key={workType.id}
              className="group cursor-pointer p-6 bg-card border-border hover:border-primary/50 hover:bg-card/80 transition-all duration-200"
              onClick={() => router.push(`/fanlar?ish=${workType.id}`)}
            >
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {icons[workType.id]}
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-1">
                    {workType.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {workType.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}
