"use client"

import * as React from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface FormSelectProps {
  name: string
  defaultValue?: string
  placeholder?: string
  className?: string
  children: React.ReactNode
}

/**
 * FormSelect is a small helper that wires shadcn/ui Select to HTML forms.
 * It mirrors the selected value into a hidden input so Server Actions/GET forms receive it.
 */
export function FormSelect({ name, defaultValue, placeholder, className, children }: FormSelectProps) {
  const [value, setValue] = React.useState<string | undefined>(defaultValue)

  return (
    <>
      <input type="hidden" name={name} value={value ?? ""} />
      <Select defaultValue={defaultValue} onValueChange={setValue}>
        <SelectTrigger className={className}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {children}
        </SelectContent>
      </Select>
    </>
  )
}

export { SelectItem }


