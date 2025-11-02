import { subtaskSchema } from "@/app/api/subtasks/schema"
import { SkeletonSubtasks, Task } from "@/components/todos/components"
import { useTodoStore } from "@/store/todo"
import { Task as TaskType, Todo as TodoType } from "@/types/todos"
import { experimental_useObject as useObject } from "@ai-sdk/react"
import { toast } from "sonner"
import { v4 as uuid } from "uuid"
interface TodoProps {
  todo: TodoType
}

export function Todo({ todo }: TodoProps) {
  const addSubTasks = useTodoStore((state) => state.addSubTasks)

  const {
    object: subtasks,
    submit,
    isLoading,
  } = useObject({
    api: "/api/subtasks",
    schema: subtaskSchema,
    onFinish: (result) => {
      if (result.error) {
        toast.error(result.error.message)
        return
      }
      toast.success("Subtasks generated successfully")
      if (!result.object) return
      addSubTasks(
        todo.id,
        result.object.map((task) => ({
          ...task,
          id: uuid(),
        }))
      )
    },
  })

  return (
    <div className="grid gap-1">
      <Task todoId={todo.id} task={todo} submit={submit} />

      {todo.subTasks.length > 0 && (
        <div className="pl-8 mb-2">
          {todo.subTasks.map((task) => (
            <Task
              todoId={todo.id}
              task={task as TaskType}
              isSubtask
              key={task.id}
            />
          ))}
        </div>
      )}

      {isLoading &&
        (subtasks ? (
          <div className="pl-8 mb-2">
            {subtasks.map((task, idx) => (
              <Task
                todoId={todo.id}
                task={task as TaskType}
                isSubtask
                key={`streaming-${idx}`}
              />
            ))}
          </div>
        ) : (
          <SkeletonSubtasks />
        ))}
    </div>
  )
}
