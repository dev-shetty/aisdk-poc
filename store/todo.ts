import { create } from "zustand"
import { combine } from "zustand/middleware"
import { v4 as uuid } from "uuid"
import { Todo } from "@/types"

type TodosState = {
  todos: Todo[]
}

const initialValues: TodosState = {
  todos: [
    {
      id: uuid(),
      task: "This is a Parent Todo",
      isChecked: false,
      subTasks: [
        {
          task: "This is a Child task",
          isChecked: false,
        },
        {
          task: "This is another Child task",
          isChecked: false,
        },
      ],
    },
  ],
}

const useTodos = combine(initialValues, (set, get) => ({
  addTodo: (newTodo: Todo) => {
    set((state) => ({
      todos: [...state.todos, newTodo],
    }))
  },

  removeTodo: (currentTodoId: string) => {
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== currentTodoId),
    }))
  },

  addSubTasks: (todoId: string, subTasks: Task[]) => {
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === todoId
          ? {
              ...todo,
              subTasks: [...todo.subTasks, ...subTasks],
            }
          : todo
      ),
    }))
  },

  toggleCheck: (todoId: string, subTaskId?: string) => {
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === todoId
          ? {
              ...todo,
              isChecked: !todo.isChecked,
            }
          : todo
      ),
    }))
  },
}))

export const useTodoStore = create(useTodos)
