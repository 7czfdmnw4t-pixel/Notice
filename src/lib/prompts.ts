export type PromptId = 1 | 2 | 3 | 4

export type ReflectionAnswers = {
  answer1: string
  answer2: string
  answer3: string
  answer4: string
}

export const PROMPTS = [
  {
    id: 1 as const,
    entryQuestion:
      "Tell me a recent positive experience. It doesn’t matter how small.",
    entryGuidance:
      "Look for the day-to-day experiences that often pass us by. Short and sharp is fine.",
    entryExamples:
      "I got up early and trained despite not feeling motivated; I went to bed on time instead of staying up scrolling; I messaged my friend to see how she was going; My daughter gave me an unprompted hug",
    revisitHeading: "The Experience",
    answerKey: "answer1" as const,
  },
  {
    id: 2 as const,
    entryQuestion: "What made this a positive experience?",
    entryGuidance:
      "You should add detail here that describes what it was about this experience that made it positive.",
    entryExamples:
      "I didn't rely on motivation, I kept the commitment I'd made to myself; I chose what was good for tomorrow rather than what was immediately pleasurable; I took the initiative to reach out to someone I care about; It was spontaneous, genuine and not something I asked for",
    revisitHeading: "Why it was good",
    answerKey: "answer2" as const,
  },
  {
    id: 3 as const,
    entryQuestion:
      "What would you say to someone else who had this experience?",
    entryGuidance:
      "Think about what you would say to someone else if you heard them say they had experienced the same thing or achieved the same success.",
    entryExamples:
      "Good work. You didn't feel like doing it but you did it anyway. That's discipline; Good call. You looked after tomorrow's version of yourself; That was a nice thing to do. You're a good friend; That's beautiful. Enjoy those moments",
    revisitHeading: "What you’d tell someone else",
    answerKey: "answer3" as const,
  },
  {
    id: 4 as const,
    entryQuestion:
      "What does this experience show you - What have you learnt from this?",
    entryGuidance:
      "Think about what this experience is demonstrating about you, your life, your successes, your awesomeness!",
    entryExamples:
      "I can choose what to do rather than being controlled by how I feel; I can make decisions based on longer-term outcomes rather than short-term impulses; I'm someone who values relationships and makes an effort to maintain them; I have a loving connection. The little interactions I have with her matter",
    revisitHeading: "What you learned",
    answerKey: "answer4" as const,
  },
] as const

export function answerForPrompt(
  answers: ReflectionAnswers,
  promptId: PromptId
): string {
  const prompt = PROMPTS[promptId - 1]
  return answers[prompt.answerKey]
}

export function trimAnswer(value: string): string {
  return value.trim()
}

export function allAnswersComplete(answers: ReflectionAnswers): boolean {
  return (
    trimAnswer(answers.answer1) !== "" &&
    trimAnswer(answers.answer2) !== "" &&
    trimAnswer(answers.answer3) !== "" &&
    trimAnswer(answers.answer4) !== ""
  )
}
