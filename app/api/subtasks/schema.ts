import z, { uuid } from "zod"
import { v4 as uuidv4 } from "uuid"
import { Task } from "@/types"

export const subtaskSchema: z.ZodType<Task[]> = z.array(
  z.object({
    id: z.string(),
    task: z.string().describe("A atomic task which can be completed"),
    isChecked: z.boolean().default(false),
  })
)
