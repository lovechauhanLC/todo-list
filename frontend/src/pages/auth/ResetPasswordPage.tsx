import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  resetPasswordSchema,
  ResetPasswordInput
} from "../../validation/authSchemas";
import { useMutation } from "@tanstack/react-query";
import { resetPasswordRequest } from "../../api/auth";

export const ResetPasswordPage = () => {
  const [serverMessage, setServerMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema)
  });

  const mutation = useMutation({
    mutationFn: resetPasswordRequest,
    onSuccess: (data) => {
      setServerMessage(data.message);
    },
    onError: (err: any) => {
      const msg = err?.response?.data?.message || "Unable to reset password";
      setServerMessage(msg);
    }
  });

  const onSubmit = (values: ResetPasswordInput) => {
    setServerMessage(null);
    mutation.mutate(values);
  };

  return (
    <div>
      <h1 style={{ marginBottom: "1rem" }}>Reset password</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label className="form-label">Reset token</label>
          <input className="form-input" {...register("token")} />
          {errors.token && <div className="form-error">{errors.token.message}</div>}
        </div>
        <div className="form-group">
          <label className="form-label">New password</label>
          <input className="form-input" type="password" {...register("password")} />
          {errors.password && (
            <div className="form-error">{errors.password.message}</div>
          )}
        </div>
        <button className="button" type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Updating..." : "Reset password"}
        </button>
      </form>
      {serverMessage && (
        <div style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>{serverMessage}</div>
      )}
    </div>
  );
};
