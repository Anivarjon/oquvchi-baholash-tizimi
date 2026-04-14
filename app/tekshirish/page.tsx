'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CameraCapture } from '@/components/camera-capture'
import { getWorkTypeName, getSubjectName, type WorkType } from '@/lib/store'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

function TekshirishContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const workType = searchParams.get('ish') as WorkType
  const subjectId = searchParams.get('fan') as string
  const topicName = searchParams.get('mavzu_nomi') as string

  const [studentName, setStudentName] = useState('')
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [isChecking, setIsChecking] = useState(false)

  if (!workType || !subjectId || !topicName) {
    router.push('/ish-turlari')
    return null
  }

  const handleCapture = (imageData: string) => {
    setCapturedImage(imageData)
  }

  const handleCheck = async () => {
    if (!studentName.trim()) {
      toast.error("O'quvchi ismini kiriting")
      return
    }
    
    if (!capturedImage) {
      toast.error("Avval javob rasmini oling")
      return
    }

    setIsChecking(true)

    try {
      const response = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: capturedImage,
          studentName: studentName.trim(),
          workType,
          subject: getSubjectName(subjectId),
          topic: topicName
        })
      })

      if (!response.ok) {
        throw new Error('Tekshirishda xatolik')
      }

      const result = await response.json()
      
      // Store result in sessionStorage for next page
      sessionStorage.setItem('checkResult', JSON.stringify({
        ...result,
        studentName: studentName.trim(),
        workType,
        subject: getSubjectName(subjectId),
        topic: topicName,
        image: capturedImage
      }))

      router.push('/natija')
    } catch {
      toast.error("Tekshirishda xatolik yuz berdi. Qaytadan urinib ko'ring.")
    } finally {
      setIsChecking(false)
    }
  }

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => router.back()}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Ishni tekshirish</h1>
            <p className="text-sm text-muted-foreground">
              {getWorkTypeName(workType)} - {getSubjectName(subjectId)} - {topicName}
            </p>
          </div>
        </div>

        {/* Student Name */}
        <div className="mb-6">
          <Label htmlFor="studentName" className="text-foreground mb-2 block">
            O&apos;quvchi ismi
          </Label>
          <Input 
            id="studentName"
            placeholder="Masalan: Ali Valiyev"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            className="bg-card border-border text-foreground"
          />
        </div>

        {/* Camera Section */}
        <div className="mb-6">
          <Label className="text-foreground mb-3 block">
            O&apos;quvchi javobini rasmga oling
          </Label>
          <CameraCapture onCapture={handleCapture} />
        </div>

        {/* Submit Button */}
        {capturedImage && (
          <Button 
            onClick={handleCheck}
            disabled={isChecking || !studentName.trim()}
            className="w-full py-6 text-lg bg-primary text-primary-foreground"
          >
            {isChecking ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                AI tekshirmoqda...
              </>
            ) : (
              'AI orqali tekshirish'
            )}
          </Button>
        )}
      </div>
    </main>
  )
}

export default function TekshirishPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Yuklanmoqda...</div>
      </div>
    }>
      <TekshirishContent />
    </Suspense>
  )
}
