import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { MobileNav } from '@/components/site/mobile-nav'
import { LogoutButton } from '@/components/logout-button'

export async function SiteHeader() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-6xl px-4 py-4 md:py-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-semibold tracking-tight text-base sm:text-lg md:text-xl">Path Recomend</Link>
          <nav className="hidden md:flex items-center gap-5 text-sm md:text-base text-muted-foreground">
            <Link href="/quiz" className="hover:text-foreground">Quiz</Link>
            <Link href="/catalog" className="hover:text-foreground">Catalog</Link>
          </nav>
        </div>
        <div className="hidden md:flex items-center gap-3">
          {!user ? (
            <Link href="/auth/login">
              <Button variant="outline">Login</Button>
            </Link>
          ) : (
            <>
              <Link href="/protected">
                <Button variant="outline">Dashboard</Button>
              </Link>
              <LogoutButton />
            </>
          )}
        </div>
        <MobileNav isLoggedIn={!!user} />
      </div>
    </header>
  )
}


