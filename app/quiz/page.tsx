import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { scoreCourses, type QuizAnswers } from '@/lib/recommendation'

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

  // Minimal Typeform-like layout (server-rendered form)
  return (
    <div className="min-h-[80vh] mx-auto max-w-xl flex flex-col items-stretch justify-center gap-8 p-6">
      <form action={submitQuiz} className="grid gap-6">
        <fieldset className="grid gap-2">
          <label className="text-sm text-muted-foreground">What topic are you most curious about?</label>
          <select name="topic" className="h-12 rounded-md border px-3">
            <option>Leadership</option>
            <option>Communication</option>
            <option>Product</option>
            <option>Finance</option>
            <option>AI</option>
          </select>
        </fieldset>

        <fieldset className="grid gap-2">
          <label className="text-sm text-muted-foreground">Current experience level</label>
          <select name="level" className="h-12 rounded-md border px-3">
            <option>beginner</option>
            <option>intermediate</option>
            <option>advanced</option>
          </select>
        </fieldset>

        <fieldset className="grid gap-2">
          <label className="text-sm text-muted-foreground">Time per week</label>
          <select name="weeklyTime" className="h-12 rounded-md border px-3">
            <option value="lt3">&lt; 3h</option>
            <option value="3to5">3–5h</option>
            <option value="5to8">5–8h</option>
            <option value="gt8">8h+</option>
          </select>
        </fieldset>

        <fieldset className="grid gap-2">
          <label className="text-sm text-muted-foreground">Preferred style</label>
          <select name="style" className="h-12 rounded-md border px-3">
            <option>theory</option>
            <option>hands-on</option>
            <option>mixed</option>
          </select>
        </fieldset>

        <fieldset className="grid gap-2">
          <label className="text-sm text-muted-foreground">Your main motivation</label>
          <select name="motivation" className="h-12 rounded-md border px-3">
            <option value="career">Career switch</option>
            <option value="upskill">Upskill</option>
            <option value="hobby">Hobby</option>
            <option value="academic">Academic</option>
          </select>
        </fieldset>

        <button type="submit" className="h-12 rounded-md bg-primary text-primary-foreground">Get my recommendations</button>
      </form>
    </div>
  )
}


