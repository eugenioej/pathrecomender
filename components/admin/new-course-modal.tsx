"use client"

import { useSearchParams, useRouter } from 'next/navigation'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import Link from 'next/link'
import * as React from 'react'

export function NewCourseModal({ children }: { children: React.ReactNode }) {
  const params = useSearchParams()
  const router = useRouter()
  const isOpen = params.get('modal') === 'new'
  return (
    <Dialog open={isOpen} onOpenChange={(o) => { if (!o) router.push('/protected/admin/courses') }}>
      <DialogHeader>
        <DialogTitle>New course</DialogTitle>
      </DialogHeader>
      <DialogContent>
        {children}
      </DialogContent>
      <DialogFooter>
        <Link href="/protected/admin/courses" className="text-sm underline cursor-pointer">Cancel</Link>
      </DialogFooter>
    </Dialog>
  )
}


