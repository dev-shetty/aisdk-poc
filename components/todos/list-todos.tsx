"use client"

import { Todo } from "@/components/todos/components"
import { useTodoStore } from "@/store/todo"

export function ListTodos() {
  const todos = useTodoStore((state) => state.todos)

  return (
    <ul className="container grid">
      {todos.map((todo) => (
        <Todo key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}
