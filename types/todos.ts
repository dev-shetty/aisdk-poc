export type Task = {
  task: string
  isChecked: boolean
}

export type Todo = Task & {
  id: string
  subTasks: Task[]
}
