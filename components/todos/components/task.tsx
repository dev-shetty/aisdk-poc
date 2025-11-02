import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { useTodoStore } from "@/store/todo"
import { Task as TaskType } from "@/types"
import { StarsIcon } from "lucide-react"

interface TaskProps {
  todoId: string
  task: TaskType
  submit?: ({ task }: { task: string }) => void
  isSubtask?: boolean
}

export function Task({ task, todoId, submit, isSubtask }: TaskProps) {
  const toggleChecked = useTodoStore((state) => state.toggleCheck)

  return (
    <div className="flex items-center gap-2">
      <Checkbox
        checked={task?.isChecked}
        onCheckedChange={() =>
          toggleChecked(todoId, isSubtask ? task.id : undefined)
        }
      />
      <div className="flex items-center gap-1">
        <li className="list-none">{task?.task}</li>
        {submit && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() =>
              submit({
                task: task.task,
              })
            }
          >
            <StarsIcon size={4} />
          </Button>
        )}
      </div>
    </div>
  )
}
