import { subtaskSchema } from "@/app/api/subtasks/schema"
import { SkeletonSubtasks, Task } from "@/components/todos/components"
import { useTodoStore } from "@/store/todo"
import { Task as TaskType, Todo as TodoType } from "@/types/todos"
import { experimental_useObject as useObject } from "@ai-sdk/react"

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
      console.log("res", result.object)
      addSubTasks(todo.id, result.object ?? [])
    },
  })

  return (
    <div className="grid gap-1">
      <Task todoId={todo.id} task={todo} submit={submit} />

      {isLoading ? (
        subtasks ? (
          <div className="pl-8 mb-2">
            {subtasks.map((task) => (
              <Task
                todoId={todo.id}
                task={task as TaskType}
                isSubtask
                key={todo.id}
              />
            ))}
          </div>
        ) : (
          <SkeletonSubtasks />
        )
      ) : (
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
    </div>
  )
}
