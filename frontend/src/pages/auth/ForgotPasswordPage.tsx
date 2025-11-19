import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotPasswordSchema,
  ForgotPasswordInput
} from "../../validation/authSchemas";
import { useMutation } from "@tanstack/react-query";
import { forgotPasswordRequest } from "../../api/auth";
import { Link } from "react-router-dom";

export const ForgotPasswordPage = () => {
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [resetToken, setResetToken] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema)
  });

  const mutation = useMutation({
    mutationFn: forgotPasswordRequest,
    onSuccess: (data) => {
      setServerMessage(data.message);
      if (data.resetToken) {
        setResetToken(data.resetToken);
      }
    },
    onError: () => {
      setServerMessage("Unable to generate reset link");
    }
  });

  const onSubmit = (values: ForgotPasswordInput) => {
    setServerMessage(null);
    setResetToken(null);
    mutation.mutate(values);
  };

  return (
    <div>
      <h1 style={{ marginBottom: "1rem" }}>Forgot password</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" {...register("email")} />
          {errors.email && <div className="form-error">{errors.email.message}</div>}
        </div>
        <button className="button" type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Processing..." : "Send reset link"}
        </button>
      </form>
      {serverMessage && (
        <div style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>{serverMessage}</div>
      )}
      {resetToken && (
        <div style={{ marginTop: "0.75rem", fontSize: "0.8rem" }}>
          <div style={{ marginBottom: "0.25rem" }}>Reset token (for demo only):</div>
          <code
            style={{
              display: "block",
              padding: "0.5rem",
              borderRadius: "0.5rem",
              backgroundColor: "rgba(15,23,42,0.8)",
              border: "1px solid rgba(148,163,184,0.5)"
            }}
          >
            {resetToken}
          </code>
          <div style={{ marginTop: "0.5rem" }}>
            Use this token on the{" "}
            <Link className="link" to="/reset-password">
              Reset password
            </Link>{" "}
            screen.
          </div>
        </div>
      )}
    </div>
  );
};
