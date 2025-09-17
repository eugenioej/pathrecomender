import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Celebrate } from '@/components/result/celebrate'

export default function ResultPage({ searchParams }: { searchParams: { ids?: string } }) {
  return (
    <div className="mx-auto max-w-5xl p-6 grid gap-6">
      <Celebrate />
      <h1 className="text-2xl font-semibold">Your top picks</h1>
      <ResultsGrid ids={searchParams.ids} />
      <div className="pt-2">
        <a href="/quiz" className="text-sm underline">Retake quiz</a>
      </div>
    </div>
  )
}

// Server component for fetching results, then rendered by the client wrapper above
async function ResultsGrid({ ids }: { ids?: string }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const courseIds = (ids ?? '').split(',').filter(Boolean)
  if (!courseIds.length) redirect('/quiz')

  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .in('id', courseIds)
  if (error) redirect('/quiz')

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {(data ?? []).map(course => (
        <div key={course.id} className="rounded-xl border overflow-hidden bg-card">
          <div className="relative h-40">
            <Image src={course.image_url} alt={course.title} fill className="object-cover" />
          </div>
          <div className="p-4 grid gap-2">
            <h2 className="font-medium">{course.title}</h2>
            <p className="text-sm text-muted-foreground line-clamp-3">{course.description}</p>
            <a className="text-primary underline text-sm" href={course.link} target="_blank" rel="noreferrer">Open course →</a>
          </div>
        </div>
      ))}
    </div>
  )
}


