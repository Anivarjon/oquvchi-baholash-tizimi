'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { 
  ArrowLeft, 
  Home, 
  Send, 
  CheckCircle, 
  XCircle, 
  Lightbulb,
  Star,
  Loader2
} from 'lucide-react'
import { toast } from 'sonner'

interface CheckResult {
  studentName: string
  workType: string
  subject: string
  topic: string
  grade: number
  maxGrade: number
  feedback: string
  mistakes: string[]
  recommendations: string[]
  timestamp: string
  image: string
}

export default function NatijaPage() {
  const router = useRouter()
  const [result, setResult] = useState<CheckResult | null>(null)
  const [isSendingToAdmin, setIsSendingToAdmin] = useState(false)
  const [showParentForm, setShowParentForm] = useState(false)
  const [parentUsername, setParentUsername] = useState('')
  const [isSendingToParent, setIsSendingToParent] = useState(false)
  const [adminSent, setAdminSent] = useState(false)

  useEffect(() => {
    const stored = sessionStorage.getItem('checkResult')
    if (stored) {
      setResult(JSON.parse(stored))
    } else {
      router.push('/ish-turlari')
    }
  }, [router])

  const getGradeColor = (grade: number) => {
    if (grade >= 4) return 'text-accent'
    if (grade >= 3) return 'text-chart-3'
    return 'text-destructive'
  }

  const getGradeLabel = (grade: number) => {
    if (grade === 5) return "A'lo"
    if (grade === 4) return "Yaxshi"
    if (grade === 3) return "Qoniqarli"
    if (grade === 2) return "Qoniqarsiz"
    return "Yomon"
  }

  const sendToAdmin = async () => {
    if (!result) return
    
    setIsSendingToAdmin(true)
    try {
      const response = await fetch('/api/telegram/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result)
      })

      if (!response.ok) throw new Error('Failed to send')
      
      toast.success("Natija adminга yuborildi!")
      setAdminSent(true)
    } catch {
      toast.error("Yuborishda xatolik yuz berdi")
    } finally {
      setIsSendingToAdmin(false)
    }
  }

  const sendToParent = async () => {
    if (!result || !parentUsername.trim()) return
    
    setIsSendingToParent(true)
    try {
      const response = await fetch('/api/telegram/parent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...result,
          parentUsername: parentUsername.trim().replace('@', '')
        })
      })

      if (!response.ok) throw new Error('Failed to send')
      
      toast.success("Natija ota-onaga yuborildi!")
      setShowParentForm(false)
    } catch {
      toast.error("Yuborishda xatolik yuz berdi")
    } finally {
      setIsSendingToParent(false)
    }
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => router.push('/ish-turlari')}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-2xl font-bold text-foreground">Natija</h1>
          </div>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => router.push('/')}
            className="text-muted-foreground hover:text-foreground"
          >
            <Home className="w-5 h-5" />
          </Button>
        </div>

        {/* Student Info */}
        <Card className="p-4 bg-card border-border mb-4">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-muted-foreground">O&apos;quvchi:</span>
              <p className="font-medium text-foreground">{result.studentName}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Fan:</span>
              <p className="font-medium text-foreground">{result.subject}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Mavzu:</span>
              <p className="font-medium text-foreground">{result.topic}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Ish turi:</span>
              <p className="font-medium text-foreground">{result.workType}</p>
            </div>
          </div>
        </Card>

        {/* Grade */}
        <Card className="p-6 bg-card border-border mb-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star 
                key={star}
                className={`w-8 h-8 ${star <= result.grade ? 'text-chart-3 fill-chart-3' : 'text-muted'}`}
              />
            ))}
          </div>
          <div className={`text-5xl font-bold mb-2 ${getGradeColor(result.grade)}`}>
            {result.grade}/{result.maxGrade}
          </div>
          <p className={`text-lg font-medium ${getGradeColor(result.grade)}`}>
            {getGradeLabel(result.grade)}
          </p>
        </Card>

        {/* Feedback */}
        <Card className="p-4 bg-card border-border mb-4">
          <h3 className="font-semibold text-foreground mb-2">Umumiy baho</h3>
          <p className="text-muted-foreground">{result.feedback}</p>
        </Card>

        {/* Mistakes */}
        {result.mistakes && result.mistakes.length > 0 && (
          <Card className="p-4 bg-card border-border mb-4">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-destructive" />
              Kamchiliklar
            </h3>
            <ul className="space-y-2">
              {result.mistakes.map((mistake, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-destructive mt-0.5">•</span>
                  {mistake}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Recommendations */}
        {result.recommendations && result.recommendations.length > 0 && (
          <Card className="p-4 bg-card border-border mb-6">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-chart-3" />
              Tavsiyalar
            </h3>
            <ul className="space-y-2">
              {result.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  {rec}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Actions */}
        <div className="space-y-3">
          {!adminSent && (
            <Button 
              onClick={sendToAdmin}
              disabled={isSendingToAdmin}
              className="w-full bg-primary text-primary-foreground"
            >
              {isSendingToAdmin ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Send className="w-4 h-4 mr-2" />
              )}
              Admin Telegram&apos;ga yuborish
            </Button>
          )}

          {adminSent && !showParentForm && (
            <Button 
              onClick={() => setShowParentForm(true)}
              variant="outline"
              className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground"
            >
              <Send className="w-4 h-4 mr-2" />
              Ota-onaga natijani yuborish
            </Button>
          )}

          {showParentForm && (
            <Card className="p-4 bg-card border-border">
              <h3 className="font-semibold text-foreground mb-3">
                Ota-ona Telegram username&apos;ini kiriting
              </h3>
              <div className="flex gap-2">
                <input 
                  type="text"
                  placeholder="@username"
                  value={parentUsername}
                  onChange={(e) => setParentUsername(e.target.value)}
                  className="flex-1 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                />
                <Button 
                  onClick={sendToParent}
                  disabled={isSendingToParent || !parentUsername.trim()}
                  className="bg-accent text-accent-foreground"
                >
                  {isSendingToParent ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Eslatma: Ota-ona avval botga /start buyrug&apos;ini yuborgan bo&apos;lishi kerak
              </p>
            </Card>
          )}

          <Button 
            onClick={() => router.push('/ish-turlari')}
            variant="outline"
            className="w-full border-border text-foreground"
          >
            Yangi ish tekshirish
          </Button>
        </div>
      </div>
    </main>
  )
}
