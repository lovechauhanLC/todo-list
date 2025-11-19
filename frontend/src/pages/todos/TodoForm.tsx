import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { todoSchema, TodoInput } from "../../validation/todoSchemas";

interface Props {
  onSubmit: (payload: TodoInput) => void;
  loading: boolean;
}

export const TodoForm = ({ onSubmit, loading }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<TodoInput>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      title: "",
      description: ""
    }
  });

  const handleFormSubmit = (values: TodoInput) => {
    onSubmit(values);
    reset({ title: "", description: "" });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          className="form-input"
          placeholder="What do you want to work on?"
          {...register("title")}
        />
        {errors.title && <div className="form-error">{errors.title.message}</div>}
      </div>
      <div className="form-group">
        <label className="form-label">Details (optional)</label>
        <input
          className="form-input"
          placeholder="Extra context if you need it"
          {...register("description")}
        />
        {errors.description && (
          <div className="form-error">{errors.description.message}</div>
        )}
      </div>
      <button className="button" type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add todo"}
      </button>
    </form>
  );
};
