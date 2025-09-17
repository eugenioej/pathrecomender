import { redirect } from 'next/navigation'
import { requireAdmin } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { NewCourseModal } from '@/components/admin/new-course-modal'
import { FormSelect, SelectItem } from '@/components/ui/form-select'
import { Pencil, Eye, Trash2 } from 'lucide-react'
import Link from 'next/link'

export default async function AdminCoursesPage({ searchParams }: { searchParams?: { q?: string; topic?: string } }) {
  const { isAdmin } = await requireAdmin()
  if (!isAdmin) redirect('/protected')

  const supabase = await createClient()
  const q = (searchParams?.q || '').toLowerCase()
  const topicParam = searchParams?.topic
  const topic = topicParam && topicParam !== 'all' ? topicParam : undefined
  const { data } = await supabase.from('courses').select('*').order('created_at', { ascending: false })
  const filtered = (data || []).filter((c) => {
    const matchQ = q ? (c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)) : true
    const matchTopic = topic ? c.topic === topic : true
    return matchQ && matchTopic
  })

  async function addCourse(formData: FormData) {
    'use server'
    const admin = createAdminClient()
    await admin.from('courses').insert({
      title: String(formData.get('title') || ''),
      description: String(formData.get('description') || ''),
      image_url: String(formData.get('image_url') || ''),
      link: String(formData.get('link') || ''),
      topic: String(formData.get('topic') || ''),
      level: String(formData.get('level') || 'beginner'),
      weekly_time_hours: Number(formData.get('weekly_time_hours') || 3),
      style: String(formData.get('style') || 'mixed'),
      tags: [],
    })
    redirect('/protected/admin/courses')
  }

  async function deleteCourse(formData: FormData) {
    'use server'
    const id = String(formData.get('id') || '')
    const admin = createAdminClient()
    await admin.from('courses').delete().eq('id', id)
    redirect('/protected/admin/courses')
  }

  return (
    <div className="mx-auto max-w-6xl p-6 grid gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Courses Catalog</h1>
        <Link href="/protected/admin/courses?modal=new" className="cursor-pointer">
          <Button className="cursor-pointer">New course</Button>
        </Link>
      </div>

      {/* New course modal (client-controlled for consistent hydration) */}
      <NewCourseModal>
          <form action={addCourse} className="grid gap-4">
            <div className="grid gap-1">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" required />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" required />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="image_url">Image URL</Label>
              <Input id="image_url" name="image_url" required />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="link">Course link</Label>
              <Input id="link" name="link" required />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="grid gap-1">
                <Label htmlFor="topic">Topic</Label>
                <FormSelect name="topic" placeholder="Select topic">
                  <SelectItem value="Leadership">Leadership</SelectItem>
                  <SelectItem value="Communication">Communication</SelectItem>
                  <SelectItem value="Product">Product</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="AI">AI</SelectItem>
                </FormSelect>
              </div>
              <div className="grid gap-1">
                <Label htmlFor="level">Level</Label>
                <FormSelect name="level" placeholder="Select level" >
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </FormSelect>
              </div>
              <div className="grid gap-1">
                <Label htmlFor="style">Style</Label>
                <FormSelect name="style" placeholder="Select style">
                  <SelectItem value="mixed">Mixed</SelectItem>
                  <SelectItem value="theory">Theory</SelectItem>
                  <SelectItem value="hands-on">Hands-on</SelectItem>
                </FormSelect>
              </div>
            </div>
            <div className="grid gap-1">
              <Label htmlFor="weekly_time_hours">Weekly time (hours)</Label>
              <Input id="weekly_time_hours" type="number" name="weekly_time_hours" min={1} max={40} defaultValue={3} />
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <Link href="/protected/admin/courses" className="text-sm underline cursor-pointer">Cancel</Link>
              <Button type="submit" className="cursor-pointer">Add course</Button>
            </div>
          </form>
      </NewCourseModal>

      <Card>
        <CardHeader>
          <CardTitle>All courses</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3" action="/protected/admin/courses" method="get">
            <Input name="q" placeholder="Search by title or description" defaultValue={q} />
            <FormSelect name="topic" defaultValue={topic ? topic : "all"}>
              <SelectItem value="all">All topics</SelectItem>
              <SelectItem value="Leadership">Leadership</SelectItem>
              <SelectItem value="Communication">Communication</SelectItem>
              <SelectItem value="Product">Product</SelectItem>
              <SelectItem value="Finance">Finance</SelectItem>
              <SelectItem value="AI">AI</SelectItem>
            </FormSelect>
            <Button type="submit" variant="outline">Filter</Button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((c) => (
              <div key={c.id} className="rounded-xl border overflow-hidden bg-card flex flex-col">
                <div className="relative h-44">
                  <Image src={c.image_url} alt={c.title} fill className="object-cover" />
                </div>
                <div className="p-4 grid gap-2">
                  <div className="font-semibold line-clamp-1">{c.title}</div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{c.topic.charAt(0).toUpperCase() + c.topic.slice(1)}</Badge>
                    <Badge>{c.level.charAt(0).toUpperCase() + c.level.slice(1)}</Badge>
                    <Badge>{c.style.charAt(0).toUpperCase() + c.style.slice(1)}</Badge>
                    <Badge>{c.weekly_time_hours}h/w</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-3">{c.description}</p>
                  <div className="flex items-center gap-1.5 pt-1 group">
                    <Link className="p-1.5 rounded-md hover:bg-accent cursor-pointer text-muted-foreground hover:text-foreground transition-colors" title="Edit" href={`/protected/admin/courses/${c.id}`}>
                      <Pencil className="size-3.5" />
                    </Link>
                    <a className="p-1.5 rounded-md hover:bg-accent cursor-pointer text-muted-foreground hover:text-foreground transition-colors" title="Open" href={c.link} target="_blank" rel="noreferrer">
                      <Eye className="size-3.5" />
                    </a>
                    <form action={deleteCourse} className="ml-auto">
                      <input type="hidden" name="id" value={c.id} />
                      <Button variant="ghost" size="sm" className="cursor-pointer text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity" title="Delete">
                        <Trash2 className="size-3.5" />
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


