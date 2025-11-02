import { CreateTodo, ListTodos } from "@/components/todos"

export default function Home() {
  return (
    <div className="flex flex-col gap-4 min-h-screen items-center p-24 font-sans">
      <h1 className="text-4xl font-bold">My Todo</h1>
      <CreateTodo />
      <ListTodos />
    </div>
  )
}
