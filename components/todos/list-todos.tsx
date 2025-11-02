"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { useTodoStore } from "@/store/todo"

export function ListTodos() {
  const todos = useTodoStore((state) => state.todos)
  const toggleChecked = useTodoStore((state) => state.toggleCheck)

  return (
    <ul>
      {todos.map((todo) => (
        <div className="flex items-center gap-2" key={todo.id}>
          <Checkbox
            checked={todo.isChecked}
            onCheckedChange={() => toggleChecked(todo.id)}
          />
          <li className="list-none">{todo.task}</li>
        </div>
      ))}
    </ul>
  )
}
