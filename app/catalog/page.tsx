import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'

export default async function CatalogPage() {
  const supabase = await createClient()
  const { data } = await supabase.from('courses').select('*').order('popularity', { ascending: false })

  return (
    <div className="mx-auto max-w-6xl p-6 grid gap-6">
      <h1 className="text-2xl font-semibold">Catalog</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {(data ?? []).map((c) => (
          <div key={c.id} className="rounded-xl border overflow-hidden bg-card flex flex-col">
            <div className="relative h-40">
              <Image src={c.image_url} alt={c.title} fill className="object-cover" />
            </div>
            <div className="p-4 grid gap-2">
              <div className="font-medium line-clamp-1">{c.title}</div>
              <p className="text-xs text-muted-foreground line-clamp-3">{c.description}</p>
              <a className="text-sm underline cursor-pointer" href={c.link} target="_blank" rel="noreferrer">Open on Udemy</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


