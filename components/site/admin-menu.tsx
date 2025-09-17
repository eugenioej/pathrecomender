"use client"

import * as React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'
import { createPortal } from 'react-dom'

export function AdminMenu() {
  const [open, setOpen] = React.useState(false)
  const [coords, setCoords] = React.useState<{ top: number; right: number } | null>(null)
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const panelRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as Node
      const inTrigger = !!rootRef.current && rootRef.current.contains(target)
      const inPanel = !!panelRef.current && panelRef.current.contains(target)
      if (!inTrigger && !inPanel) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  React.useEffect(() => {
    if (!open) return
    const el = rootRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const top = rect.bottom + 8
    const right = window.innerWidth - rect.right
    setCoords({ top, right })

    function onResize() {
      const anchor = rootRef.current
      if (!anchor) return
      const r = anchor.getBoundingClientRect()
      setCoords({ top: r.bottom + 8, right: window.innerWidth - r.right })
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onResize, { passive: true })
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onResize)
    }
  }, [open])

  return (
    <div className="relative z-[200]" ref={rootRef}>
      <Button variant="outline" onClick={() => setOpen((v) => !v)} className="cursor-pointer inline-flex items-center gap-1">
        Admin <ChevronDown className="size-4 opacity-70" />
      </Button>
      {open && coords && createPortal(
        <div
          ref={panelRef}
          className="fixed w-48 rounded-lg border bg-background shadow-lg p-1 z-[10001]"
          style={{ top: coords.top, right: coords.right }}
        >
          <Link href="/protected/admin/courses" className="block rounded-md px-3 py-2 text-sm hover:bg-accent cursor-pointer" onClick={() => setOpen(false)}>
            Courses Edit
          </Link>
          <Link href="/protected/admin/users" className="block rounded-md px-3 py-2 text-sm hover:bg-accent cursor-pointer" onClick={() => setOpen(false)}>
            Users
          </Link>
        </div>,
        document.body
      )}
    </div>
  )
}


