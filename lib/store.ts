// Types
export type WorkType = 'sinf-ishi' | 'uy-ishi' | 'nazorat-ishi' | 'mustaqil-ish' | 'loyiha-ishi'

export interface Subject {
  id: string
  name: string
  icon: string
}

export interface Topic {
  id: string
  name: string
  subjectId: string
}

export interface CheckResult {
  studentName: string
  workType: WorkType
  subject: string
  topic: string
  grade: number
  maxGrade: number
  feedback: string
  recommendations: string[]
  mistakes: string[]
  timestamp: Date
}

// Data
export const workTypes: { id: WorkType; name: string; description: string }[] = [
  { id: 'sinf-ishi', name: 'Sinf ishi', description: 'Darsda bajarilgan ishlar' },
  { id: 'uy-ishi', name: 'Uy ishi', description: 'Uyda bajarilgan topshiriqlar' },
  { id: 'nazorat-ishi', name: 'Nazorat ishi', description: 'Bilimni tekshirish ishlari' },
  { id: 'mustaqil-ish', name: 'Mustaqil ish', description: "Mustaqil bajarilgan topshiriqlar" },
  { id: 'loyiha-ishi', name: 'Loyiha ishi', description: 'Loyiha va tadqiqot ishlari' },
]

export const subjects: Subject[] = [
  { id: 'matematika', name: 'Matematika', icon: '📐' },
  { id: 'fizika', name: 'Fizika', icon: '⚛️' },
  { id: 'kimyo', name: 'Kimyo', icon: '🧪' },
  { id: 'biologiya', name: 'Biologiya', icon: '🧬' },
  { id: 'ona-tili', name: 'Ona tili', icon: '📖' },
  { id: 'ingliz-tili', name: 'Ingliz tili', icon: '🇬🇧' },
  { id: 'tarix', name: 'Tarix', icon: '📜' },
  { id: 'geografiya', name: 'Geografiya', icon: '🌍' },
  { id: 'informatika', name: 'Informatika', icon: '💻' },
]

export const topicsBySubject: Record<string, Topic[]> = {
  'matematika': [
    { id: 'mat-1', name: "Ko'paytirish jadvali", subjectId: 'matematika' },
    { id: 'mat-2', name: 'Kasrlar', subjectId: 'matematika' },
    { id: 'mat-3', name: "Tenglamalar", subjectId: 'matematika' },
    { id: 'mat-4', name: "Geometrik shakllar", subjectId: 'matematika' },
    { id: 'mat-5', name: "Foizlar", subjectId: 'matematika' },
    { id: 'mat-6', name: "Funksiyalar", subjectId: 'matematika' },
  ],
  'fizika': [
    { id: 'fiz-1', name: "Mexanika", subjectId: 'fizika' },
    { id: 'fiz-2', name: "Termodinamika", subjectId: 'fizika' },
    { id: 'fiz-3', name: "Elektr toki", subjectId: 'fizika' },
    { id: 'fiz-4', name: "Optika", subjectId: 'fizika' },
    { id: 'fiz-5', name: "Atom fizikasi", subjectId: 'fizika' },
  ],
  'kimyo': [
    { id: 'kim-1', name: "Atom tuzilishi", subjectId: 'kimyo' },
    { id: 'kim-2', name: "Kimyoviy bog'lanishlar", subjectId: 'kimyo' },
    { id: 'kim-3', name: "Oksidlanish-qaytarilish", subjectId: 'kimyo' },
    { id: 'kim-4', name: "Organik kimyo", subjectId: 'kimyo' },
  ],
  'biologiya': [
    { id: 'bio-1', name: "Hujayra tuzilishi", subjectId: 'biologiya' },
    { id: 'bio-2', name: "Genetika", subjectId: 'biologiya' },
    { id: 'bio-3', name: "Evolyutsiya", subjectId: 'biologiya' },
    { id: 'bio-4', name: "Ekologiya", subjectId: 'biologiya' },
  ],
  'ona-tili': [
    { id: 'ona-1', name: "Morfologiya", subjectId: 'ona-tili' },
    { id: 'ona-2', name: "Sintaksis", subjectId: 'ona-tili' },
    { id: 'ona-3', name: "Imlo qoidalari", subjectId: 'ona-tili' },
    { id: 'ona-4', name: "Insho yozish", subjectId: 'ona-tili' },
  ],
  'ingliz-tili': [
    { id: 'eng-1', name: "Present Tenses", subjectId: 'ingliz-tili' },
    { id: 'eng-2', name: "Past Tenses", subjectId: 'ingliz-tili' },
    { id: 'eng-3', name: "Future Tenses", subjectId: 'ingliz-tili' },
    { id: 'eng-4', name: "Vocabulary", subjectId: 'ingliz-tili' },
  ],
  'tarix': [
    { id: 'tar-1', name: "Qadimgi tarix", subjectId: 'tarix' },
    { id: 'tar-2', name: "O'rta asrlar", subjectId: 'tarix' },
    { id: 'tar-3', name: "Yangi davr", subjectId: 'tarix' },
    { id: 'tar-4', name: "Zamonaviy tarix", subjectId: 'tarix' },
  ],
  'geografiya': [
    { id: 'geo-1', name: "Materiklar", subjectId: 'geografiya' },
    { id: 'geo-2', name: "Iqlim", subjectId: 'geografiya' },
    { id: 'geo-3', name: "Aholishunoslik", subjectId: 'geografiya' },
    { id: 'geo-4', name: "Iqtisodiy geografiya", subjectId: 'geografiya' },
  ],
  'informatika': [
    { id: 'inf-1', name: "Algoritmlar", subjectId: 'informatika' },
    { id: 'inf-2', name: "Dasturlash asoslari", subjectId: 'informatika' },
    { id: 'inf-3', name: "Ma'lumotlar bazasi", subjectId: 'informatika' },
    { id: 'inf-4', name: "Tarmoqlar", subjectId: 'informatika' },
  ],
}

export function getWorkTypeName(id: WorkType): string {
  return workTypes.find(w => w.id === id)?.name || id
}

export function getSubjectName(id: string): string {
  return subjects.find(s => s.id === id)?.name || id
}

export function getTopicName(subjectId: string, topicId: string): string {
  const topics = topicsBySubject[subjectId] || []
  return topics.find(t => t.id === topicId)?.name || topicId
}
