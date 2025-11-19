import { Todo } from "../../api/todos";

interface Props {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
}

export const TodoItem = ({ todo, onToggle, onDelete }: Props) => {
  const created = new Date(todo.createdAt).toLocaleString();

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <div>
        <div className="todo-title">{todo.title}</div>
        {todo.description && (
          <div
            style={{
              fontSize: "0.85rem",
              marginTop: "0.15rem",
              color: "#cbd5f5"
            }}
          >
            {todo.description}
          </div>
        )}
        <div className="todo-meta">Created {created}</div>
      </div>
      <div className="todo-actions">
        <button className="button button-secondary" type="button" onClick={onToggle}>
          {todo.completed ? "Mark as not done" : "Mark as done"}
        </button>
        <button
          className="button button-secondary"
          style={{ fontSize: "0.8rem" }}
          type="button"
          onClick={onDelete}
        >
          Delete
        </button>
        <span className={`chip ${todo.completed ? "chip-success" : "chip-muted"}`}>
          {todo.completed ? "Completed" : "Open"}
        </span>
      </div>
    </div>
  );
};
