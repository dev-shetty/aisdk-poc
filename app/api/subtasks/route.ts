import { subtaskSchema } from "@/app/api/subtasks/schema"
import { google } from "@ai-sdk/google"
import { streamObject } from "ai"

const model = google("gemini-2.5-flash")
export const maxDuration = 30

export async function POST(req: Request) {
  const parentTask = await req.json()

  const result = streamObject({
    model,
    schema: subtaskSchema,
    prompt: `
        You are an expert task planner. When provided with a task, break it down into clear, concise, and actionable sub-tasks.
        Each sub-task should be achievable in a single focused session, easily understood, and directly contribute toward completing the main task.
        Prioritize sub-tasks according to the 80/20 rule: list the essential 20% of tasks that will yield 80% of the results first.
        Incorporate productivity principles from "Atomic Habits" and "Eat That Frog" to keep sub-tasks small, motivating, and practical.
        Only include steps from the original task—do not add unrelated tasks or expand the scope beyond what is given unless specifically asked.
        Present the sub-tasks in the optimal order for completion.
        
        For the id in the schema add a incremental random letter.

        This is the task ${parentTask.task}
    `,
  })

  return result.toTextStreamResponse()
}
