import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listTodosRequest,
  createTodoRequest,
  updateTodoRequest,
  deleteTodoRequest,
  Todo
} from "../../api/todos";
import { TodoForm } from "./TodoForm";
import { TodoItem } from "./TodoItem";
import { useState } from "react";

export const TodoPage = () => {
  const queryClient = useQueryClient();
  const [serverError, setServerError] = useState<string | null>(null);

  const todosQuery = useQuery({
    queryKey: ["todos"],
    queryFn: listTodosRequest
  });

  const createMutation = useMutation({
    mutationFn: createTodoRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    onError: () => {
      setServerError("Unable to create todo");
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Todo> }) =>
      updateTodoRequest(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    onError: () => {
      setServerError("Unable to update todo");
    }
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTodoRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    onError: () => {
      setServerError("Unable to delete todo");
    }
  });

  const onCreate = (payload: { title: string; description?: string }) => {
    setServerError(null);
    createMutation.mutate(payload);
  };

  const onToggle = (todo: Todo) => {
    setServerError(null);
    updateMutation.mutate({
      id: todo._id,
      payload: { completed: !todo.completed }
    });
  };

  const onDelete = (id: string) => {
    setServerError(null);
    deleteMutation.mutate(id);
  };

  return (
    <div>
      <h1 style={{ marginBottom: "0.5rem" }}>Your todos</h1>
      <p style={{ marginBottom: "1.25rem", fontSize: "0.85rem", color: "#9ca3af" }}>
        Add tasks, mark them as done and clean them up when you are finished.
      </p>
      <TodoForm onSubmit={onCreate} loading={createMutation.isPending} />
      {serverError && (
        <div className="form-error" style={{ marginTop: "0.75rem" }}>
          {serverError}
        </div>
      )}
      {todosQuery.isLoading ? (
        <div style={{ marginTop: "1rem", fontSize: "0.9rem" }}>Loading todos...</div>
      ) : todosQuery.isError ? (
        <div className="form-error" style={{ marginTop: "1rem" }}>
          Could not load todos
        </div>
      ) : (
        <div className="todo-list">
          {todosQuery.data && todosQuery.data.length === 0 && (
            <div style={{ fontSize: "0.85rem", color: "#9ca3af" }}>
              No todos yet. Add your first one above.
            </div>
          )}
          {todosQuery.data?.map((todo) => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onToggle={() => onToggle(todo)}
              onDelete={() => onDelete(todo._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
