import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { scoreCourses, type QuizAnswers } from '@/lib/recommendation'
import { QuizForm } from '@/components/quiz/quiz-form'

export default async function QuizPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  // Server action
  async function submitQuiz(formData: FormData) {
    'use server'
    const raw = {
      topic: String(formData.get('topic') || ''),
      level: String(formData.get('level') || ''),
      weeklyTime: String(formData.get('weeklyTime') || ''),
      style: String(formData.get('style') || ''),
      motivation: String(formData.get('motivation') || ''),
    }

    const valid =
      ['Leadership','Communication','Product','Finance','AI'].includes(raw.topic) &&
      ['beginner','intermediate','advanced'].includes(raw.level) &&
      ['lt3','3to5','5to8','gt8'].includes(raw.weeklyTime) &&
      ['theory','hands-on','mixed'].includes(raw.style) &&
      ['career','upskill','hobby','academic'].includes(raw.motivation)

    if (!valid) redirect('/quiz?error=invalid')

    const answers: QuizAnswers = raw as QuizAnswers

    const supabase = await createClient()
    const { data, error } = await supabase
      .from('courses')
      .select('*')
    if (error) redirect('/quiz?error=db')

    const top3 = scoreCourses(data ?? [], answers)
    const params = new URLSearchParams({
      ids: top3.map(c => c.id).join(','),
    })
    redirect(`/result?${params.toString()}`)
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <QuizForm onSubmit={submitQuiz} />
    </div>
  )
}


