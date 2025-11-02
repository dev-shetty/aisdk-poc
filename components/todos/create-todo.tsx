"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTodoStore } from "@/store/todo"
import { Todo } from "@/types"
import { v4 as uuid } from "uuid"

export function CreateTodo() {
  const createTodo = useTodoStore((state) => state.addTodo)

  const handleAddTodo = (formData: FormData) => {
    const task = formData.get("task") as string
    if (!task) return

    const todo: Todo = {
      id: uuid(),
      task,
      isChecked: false,
      subTasks: [],
    }

    createTodo(todo)
  }

  return (
    <div>
      <form action={handleAddTodo} className="flex gap-2">
        <Input className="border bg-slate-100" id="task" name="task" />
        <Button type="submit">Submit</Button>
      </form>
    </div>
  )
}
