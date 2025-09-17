"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"

interface QuizFormProps {
  onSubmit: (formData: FormData) => void
}

type StepKey = "topic" | "level" | "weeklyTime" | "style" | "motivation"

interface StepConfig {
  key: StepKey
  title: string
  options: { label: string; value: string }[]
}

const STEPS: StepConfig[] = [
  {
    key: "topic",
    title: "What topic are you most interested in?",
    options: [
      { label: "Leadership", value: "Leadership" },
      { label: "Communication", value: "Communication" },
      { label: "Product", value: "Product" },
      { label: "Finance", value: "Finance" },
      { label: "AI", value: "AI" },
    ],
  },
  {
    key: "level",
    title: "Your current experience level",
    options: [
      { label: "Beginner", value: "beginner" },
      { label: "Intermediate", value: "intermediate" },
      { label: "Advanced", value: "advanced" },
    ],
  },
  {
    key: "weeklyTime",
    title: "Time available per week",
    options: [
      { label: "< 3h", value: "lt3" },
      { label: "3–5h", value: "3to5" },
      { label: "5–8h", value: "5to8" },
      { label: "8h+", value: "gt8" },
    ],
  },
  {
    key: "style",
    title: "Preferred learning style",
    options: [
      { label: "Theory", value: "theory" },
      { label: "Hands‑on", value: "hands-on" },
      { label: "Mixed", value: "mixed" },
    ],
  },
  {
    key: "motivation",
    title: "What's your main motivation?",
    options: [
      { label: "Career switch", value: "career" },
      { label: "Upskill", value: "upskill" },
      { label: "Hobby", value: "hobby" },
      { label: "Academic", value: "academic" },
    ],
  },
]

export function QuizForm({ onSubmit }: QuizFormProps) {
  const [stepIndex, setStepIndex] = React.useState(0)
  const [answers, setAnswers] = React.useState<Record<StepKey, string>>({
    topic: "",
    level: "",
    weeklyTime: "",
    style: "",
    motivation: "",
  })

  const step = STEPS[stepIndex]
  const canNext = Boolean(answers[step.key])
  const isLast = stepIndex === STEPS.length - 1

  function choose(value: string) {
    setAnswers((a) => ({ ...a, [step.key]: value }))
    const isCurrentLast = stepIndex === STEPS.length - 1
    if (!isCurrentLast) {
      // Move to next after a brief pause for visual feedback
      setTimeout(() => setStepIndex((i) => Math.min(STEPS.length - 1, i + 1)), 180)
    }
  }

  function next() {
    if (!canNext) return
    if (isLast) return
    setStepIndex((i) => i + 1)
  }

  function back() {
    setStepIndex((i) => Math.max(0, i - 1))
  }

  async function submitAction(formData: FormData) {
    Object.entries(answers).forEach(([k, v]) => formData.set(k, v))
    onSubmit(formData)
  }

  const progress = ((stepIndex + 1) / STEPS.length) * 100

  return (
    <div className="mx-auto w-full max-w-xl p-6">
      <div className="h-2 w-full rounded-full bg-muted overflow-hidden mb-6">
        <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
      </div>

      <form action={submitAction} className="grid gap-6">
        {/* hidden inputs to post values to server action */}
        {Object.entries(answers).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}

        <AnimatePresence mode="wait">
          <motion.div
            key={step.key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="grid gap-5 md:gap-6"
          >
            <h2 className="text-2xl font-semibold text-center md:text-left">{step.title}</h2>
            <div className="grid grid-cols-1 gap-5 md:gap-6">
              {step.options.map((opt) => {
                const selected = answers[step.key] === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => choose(opt.value)}
                    className={
                      `text-left rounded-2xl border px-8 py-10 md:py-12 text-lg md:text-xl leading-relaxed transition min-h-[96px] md:min-h-[112px] shadow-sm ` +
                      (selected
                        ? `border-primary bg-primary/10`
                        : `hover:bg-accent`)
                    }
                  >
                    <div className="font-medium">{opt.label}</div>
                  </button>
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between pt-2">
          <Button type="button" variant="outline" onClick={back} disabled={stepIndex === 0}>
            Back
          </Button>
          {!isLast ? (
            <Button type="button" onClick={next} disabled={!canNext}>
              Next
            </Button>
          ) : (
            <Button type="submit" disabled={!canNext}>
              Get my recommendations
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}


