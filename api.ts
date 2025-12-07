import { ITask } from "@/types/tasks";

const baseUrl = "http://localhost:3001";

// GET all todos
export const getAllTodos = async (): Promise<ITask[]> => {
  const res = await fetch(`${baseUrl}/tasks`, {
    cache: "no-store",
  });
  return res.json();
};

// ADD a new todo
export const addTodo = async (todo: ITask): Promise<ITask> => {
  const res = await fetch(`${baseUrl}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: todo.id,
      text: todo.text,
      description: todo.description ?? "",
    }),
  });

  return res.json();
};

// EDIT an existing todo
export const editTodo = async (todo: ITask): Promise<ITask> => {
  const res = await fetch(`${baseUrl}/tasks/${todo.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: todo.id,
      text: todo.text,
      description: todo.description ?? "",
    }),
  });

  return res.json();
};

// DELETE
export const deleteTodo = async (id: string): Promise<void> => {
  await fetch(`${baseUrl}/tasks/${id}`, { method: "DELETE" });
};
