export type Task = {
  id: string
  task: string
  isChecked: boolean
}

export type Todo = Task & {
  subTasks: Task[]
}
