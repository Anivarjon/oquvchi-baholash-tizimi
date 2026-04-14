'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { topicsBySubject, getWorkTypeName, getSubjectName, type WorkType } from '@/lib/store'
import { ArrowLeft, Search, Plus, Check } from 'lucide-react'

function MavzularContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const workType = searchParams.get('ish') as WorkType
  const subjectId = searchParams.get('fan') as string
  const [searchQuery, setSearchQuery] = useState('')
  const [customTopic, setCustomTopic] = useState('')
  const [showCustomInput, setShowCustomInput] = useState(false)

  if (!workType || !subjectId) {
    router.push('/ish-turlari')
    return null
  }

  const topics = topicsBySubject[subjectId] || []
  const filteredTopics = topics.filter(topic => 
    topic.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleTopicSelect = (topicId: string, topicName: string) => {
    const params = new URLSearchParams({
      ish: workType,
      fan: subjectId,
      mavzu: topicId,
      mavzu_nomi: topicName
    })
    router.push(`/tekshirish?${params.toString()}`)
  }

  const handleCustomTopicSubmit = () => {
    if (customTopic.trim()) {
      const params = new URLSearchParams({
        ish: workType,
        fan: subjectId,
        mavzu: 'custom',
        mavzu_nomi: customTopic.trim()
      })
      router.push(`/tekshirish?${params.toString()}`)
    }
  }

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => router.push(`/fanlar?ish=${workType}`)}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Mavzuni tanlang</h1>
            <p className="text-sm text-muted-foreground">
              {getWorkTypeName(workType)} - {getSubjectName(subjectId)}
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="Mavzu qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-border"
          />
        </div>

        {/* Custom Topic Input */}
        {showCustomInput ? (
          <div className="mb-6 p-4 bg-card rounded-xl border border-border">
            <p className="text-sm text-muted-foreground mb-3">Yangi mavzu kiriting:</p>
            <div className="flex gap-2">
              <Input 
                placeholder="Mavzu nomini yozing..."
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                className="bg-input border-border"
                onKeyDown={(e) => e.key === 'Enter' && handleCustomTopicSubmit()}
              />
              <Button 
                onClick={handleCustomTopicSubmit}
                disabled={!customTopic.trim()}
                className="bg-primary text-primary-foreground"
              >
                <Check className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ) : (
          <Button 
            variant="outline" 
            className="mb-6 w-full border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary"
            onClick={() => setShowCustomInput(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Boshqa mavzu kiritish
          </Button>
        )}

        {/* Topic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredTopics.map((topic) => (
            <Card
              key={topic.id}
              className="group cursor-pointer p-4 bg-card border-border hover:border-primary/50 hover:bg-card/80 transition-all duration-200"
              onClick={() => handleTopicSelect(topic.id, topic.name)}
            >
              <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                {topic.name}
              </h3>
            </Card>
          ))}
        </div>

        {filteredTopics.length === 0 && !showCustomInput && (
          <div className="text-center py-8 text-muted-foreground">
            Mavzu topilmadi. Yangi mavzu qo&apos;shishingiz mumkin.
          </div>
        )}
      </div>
    </main>
  )
}

export default function MavzularPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Yuklanmoqda...</div>
      </div>
    }>
      <MavzularContent />
    </Suspense>
  )
}
