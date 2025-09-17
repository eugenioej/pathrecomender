import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { MobileNav } from '@/components/site/mobile-nav'
import { LogoutButton } from '@/components/logout-button'
import { AdminMenu } from '@/components/site/admin-menu'

export async function SiteHeader() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const admins = (process.env.ADMIN_EMAILS || '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean)
  const isAdmin = user?.email ? admins.includes(user.email.toLowerCase()) : false

  return (
    <header className="w-full border-b bg-white/10 dark:bg-black/20 backdrop-blur-xl supports-[backdrop-filter]:bg-background/50 transition-colors z-[9999] relative">
      <div className="mx-auto max-w-6xl px-4 py-4 md:py-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-semibold tracking-tight text-base sm:text-lg md:text-xl cursor-pointer">Path Recomend</Link>
          <nav className="hidden md:flex items-center gap-5 text-sm md:text-base text-muted-foreground">
            <Link href="/quiz" className="hover:text-foreground cursor-pointer">Quiz</Link>
            <Link href="/catalog" className="hover:text-foreground cursor-pointer">Catalog</Link>
            {isAdmin && <AdminMenu />}
          </nav>
        </div>
        <div className="hidden md:flex items-center gap-3">
          {!user ? (
            <Link href="/auth/login" className="cursor-pointer">
              <Button variant="outline">Login</Button>
            </Link>
          ) : (
            <>
              <Link href="/protected" className="cursor-pointer">
                <Button variant="outline">Dashboard</Button>
              </Link>
              <LogoutButton />
            </>
          )}
        </div>
        <MobileNav isLoggedIn={!!user} isAdmin={isAdmin} />
      </div>
    </header>
  )
}


