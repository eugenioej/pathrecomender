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
import { FormSelect, SelectItem } from '@/components/ui/form-select'
import Link from 'next/link'

export default async function EditCoursePage({ params }: { params: { id: string } }) {
  const { isAdmin } = await requireAdmin()
  if (!isAdmin) redirect('/protected')

  const supabase = await createClient()
  const { data: course, error } = await supabase.from('courses').select('*').eq('id', params.id).single()
  if (error || !course) redirect('/protected/admin/courses')

  async function updateCourse(formData: FormData) {
    'use server'
    const admin = createAdminClient()
    await admin.from('courses').update({
      title: String(formData.get('title') || ''),
      description: String(formData.get('description') || ''),
      image_url: String(formData.get('image_url') || ''),
      link: String(formData.get('link') || ''),
      topic: String(formData.get('topic') || ''),
      level: String(formData.get('level') || 'beginner'),
      weekly_time_hours: Number(formData.get('weekly_time_hours') || 3),
      style: String(formData.get('style') || 'mixed'),
    }).eq('id', params.id)
    redirect('/protected/admin/courses')
  }

  return (
    <div className="mx-auto max-w-3xl p-6 grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Edit course</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative h-48 mb-4 rounded-lg overflow-hidden border">
            <Image src={course.image_url} alt={course.title} fill className="object-cover" />
          </div>
          <form action={updateCourse} className="grid gap-4">
            <div className="grid gap-1">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" defaultValue={course.title} required />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" defaultValue={course.description} required />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="image_url">Image URL</Label>
              <Input id="image_url" name="image_url" defaultValue={course.image_url} required />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="link">Course link</Label>
              <Input id="link" name="link" defaultValue={course.link} required />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="grid gap-1">
                <Label htmlFor="topic">Topic</Label>
                <FormSelect name="topic" defaultValue={course.topic}>
                  <SelectItem value="Leadership">Leadership</SelectItem>
                  <SelectItem value="Communication">Communication</SelectItem>
                  <SelectItem value="Product">Product</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="AI">AI</SelectItem>
                </FormSelect>
              </div>
              <div className="grid gap-1">
                <Label htmlFor="level">Level</Label>
                <FormSelect name="level" defaultValue={course.level}>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </FormSelect>
              </div>
              <div className="grid gap-1">
                <Label htmlFor="style">Style</Label>
                <FormSelect name="style" defaultValue={course.style}>
                  <SelectItem value="mixed">Mixed</SelectItem>
                  <SelectItem value="theory">Theory</SelectItem>
                  <SelectItem value="hands-on">Hands-on</SelectItem>
                </FormSelect>
              </div>
            </div>
            <div className="grid gap-1">
              <Label htmlFor="weekly_time_hours">Weekly time (hours)</Label>
              <Input id="weekly_time_hours" type="number" name="weekly_time_hours" min={1} max={40} defaultValue={course.weekly_time_hours} />
            </div>
            <div className="flex gap-3">
              <Button type="submit" className="cursor-pointer">Save changes</Button>
              <Link className="underline text-sm self-center cursor-pointer text-muted-foreground hover:text-foreground" href="/protected/admin/courses">Cancel</Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


