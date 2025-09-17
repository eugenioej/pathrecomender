import { createClient } from '@/lib/supabase/server'

export async function requireUser() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return user ?? null
}

export async function requireAdmin() {
  const user = await requireUser()
  if (!user) return { user: null, isAdmin: false }
  const admins = (process.env.ADMIN_EMAILS || '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean)
  const isAdmin = admins.includes((user.email || '').toLowerCase())
  return { user, isAdmin }
}


