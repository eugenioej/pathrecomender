import { redirect } from 'next/navigation'
import { requireAdmin } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/admin'

export default async function AdminUsersPage() {
  const { isAdmin } = await requireAdmin()
  if (!isAdmin) redirect('/protected')

  const admin = createAdminClient()
  // List users via auth admin API
  const { data, error } = await admin.auth.admin.listUsers()
  if (error) throw error

  return (
    <div className="mx-auto max-w-4xl p-6 grid gap-6">
      <h1 className="text-2xl font-semibold">Users (admin)</h1>
      <div className="grid gap-3">
        {data.users.map((u) => (
          <div key={u.id} className="p-3 border rounded-md flex items-center justify-between">
            <div className="text-sm">
              <div className="font-medium">{u.email}</div>
              <div className="text-muted-foreground">{u.id}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


