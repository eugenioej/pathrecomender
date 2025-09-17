export interface QuizAnswers {
  topic?: 'Leadership' | 'Communication' | 'Product' | 'Finance' | 'AI'
  level?: 'beginner' | 'intermediate' | 'advanced'
  weeklyTime?: 'lt3' | '3to5' | '5to8' | 'gt8'
  style?: 'theory' | 'hands-on' | 'mixed'
  motivation?: 'career' | 'upskill' | 'hobby' | 'academic'
}

export interface CourseRow {
  id: string
  title: string
  description: string
  image_url: string
  link: string
  topic: string
  level: 'beginner' | 'intermediate' | 'advanced'
  weekly_time_hours: number
  style: 'theory' | 'hands-on' | 'mixed'
  tags: string[]
  popularity: number
}

/**
 * Simple rule-based scoring for courses. Higher score ranks higher.
 */
export function scoreCourses(courses: CourseRow[], answers: QuizAnswers): CourseRow[] {
  const scored = courses.map((c) => {
    let score = 0

    if (answers.topic && c.topic === answers.topic) score += 40
    if (answers.level && c.level === answers.level) score += 20

    if (answers.weeklyTime) {
      const hours = c.weekly_time_hours
      const bucket = hours < 3 ? 'lt3' : hours <= 5 ? '3to5' : hours <= 8 ? '5to8' : 'gt8'
      if (bucket === answers.weeklyTime) score += 15
    }

    if (answers.style && c.style === answers.style) score += 15

    // Light prior: popularity
    score += Math.min(10, Math.round(c.popularity / 10))

    return { course: c, score }
  })

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.course)
}


