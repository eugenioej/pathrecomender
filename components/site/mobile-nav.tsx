"use client"

import * as React from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { LogoutButton } from '@/components/logout-button'

interface MobileNavProps {
  isLoggedIn: boolean
  isAdmin?: boolean
}

export function MobileNav({ isLoggedIn, isAdmin = false }: MobileNavProps) {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex md:hidden">
      <Button variant="outline" size="sm" className="h-9 w-9 p-0" onClick={() => setOpen(true)} aria-label="Open menu">
        <Menu className="size-4" />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <div className="grid gap-3">
            <div className="flex items-center justify-between">
              <div className="font-semibold">Menu</div>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="size-4" />
              </Button>
            </div>
            <nav className="grid gap-2 text-sm">
              <Link className="hover:underline cursor-pointer" href="/quiz" onClick={() => setOpen(false)}>Quiz</Link>
              <Link className="hover:underline cursor-pointer" href="/catalog" onClick={() => setOpen(false)}>Catalog</Link>
              <Link className="hover:underline cursor-pointer" href="/protected" onClick={() => setOpen(false)}>Dashboard</Link>
              {isAdmin && (
                <>
                  <Link className="hover:underline cursor-pointer" href="/protected/admin/courses" onClick={() => setOpen(false)}>Courses Edit</Link>
                  <Link className="hover:underline cursor-pointer" href="/protected/admin/users" onClick={() => setOpen(false)}>Users</Link>
                </>
              )}
              {!isLoggedIn ? (
                <Link className="hover:underline cursor-pointer" href="/auth/login" onClick={() => setOpen(false)}>Login</Link>
              ) : (
                <div>
                  <LogoutButton />
                </div>
              )}
            </nav>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}


