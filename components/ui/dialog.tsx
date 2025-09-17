"use client"

import * as React from "react"

interface DialogProps {
  open: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

function Dialog({ open, onOpenChange, children }: DialogProps) {
  React.useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [open])
  return open ? (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={() => onOpenChange?.(false)} />
      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="w-full max-w-xl rounded-xl border bg-background shadow-lg">
          {children}
        </div>
      </div>
    </div>
  ) : null
}

function DialogHeader({ children }: { children?: React.ReactNode }) {
  return <div className="px-6 py-4 border-b">{children}</div>
}

function DialogTitle({ children }: { children?: React.ReactNode }) {
  return <div className="text-base font-semibold">{children}</div>
}

function DialogContent({ children }: { children?: React.ReactNode }) {
  return <div className="px-6 py-4">{children}</div>
}

function DialogFooter({ children }: { children?: React.ReactNode }) {
  return <div className="px-6 py-4 border-t flex items-center justify-end gap-3">{children}</div>
}

export { Dialog, DialogHeader, DialogTitle, DialogContent, DialogFooter }


