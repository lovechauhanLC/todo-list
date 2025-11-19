import { api } from "./client";

export interface Todo {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export const listTodosRequest = async (): Promise<Todo[]> => {
  const { data } = await api.get<Todo[]>("/api/todos");
  return data;
};

export const createTodoRequest = async (payload: {
  title: string;
  description?: string;
}): Promise<Todo> => {
  const { data } = await api.post<Todo>("/api/todos", payload);
  return data;
};

export const updateTodoRequest = async (
  id: string,
  payload: Partial<Pick<Todo, "title" | "description" | "completed">>
): Promise<Todo> => {
  const { data } = await api.put<Todo>(`/api/todos/${id}`, payload);
  return data;
};

export const deleteTodoRequest = async (id: string): Promise<{ message: string }> => {
  const { data } = await api.delete<{ message: string }>(`/api/todos/${id}`);
  return data;
};
