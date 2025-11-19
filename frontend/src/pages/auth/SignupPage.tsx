import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, SignupInput } from "../../validation/authSchemas";
import { useMutation } from "@tanstack/react-query";
import { signupRequest } from "../../api/auth";
import { useAuthStore } from "../../store/authStore";
import { Link, useNavigate } from "react-router-dom";

export const SignupPage = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema)
  });

  const mutation = useMutation({
    mutationFn: signupRequest,
    onSuccess: (data) => {
      setAuth(data);
      navigate("/todos");
    },
    onError: (err: any) => {
      const message = err?.response?.data?.message || "Unable to sign up";
      setServerError(message);
    }
  });

  const onSubmit = (values: SignupInput) => {
    setServerError(null);
    mutation.mutate(values);
  };

  return (
    <div>
      <h1 style={{ marginBottom: "1rem" }}>Create account</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label className="form-label">Name</label>
          <input className="form-input" {...register("name")} />
          {errors.name && <div className="form-error">{errors.name.message}</div>}
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" {...register("email")} />
          {errors.email && <div className="form-error">{errors.email.message}</div>}
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" {...register("password")} />
          {errors.password && <div className="form-error">{errors.password.message}</div>}
        </div>
        {serverError && (
          <div className="form-error" style={{ marginBottom: "0.75rem" }}>
            {serverError}
          </div>
        )}
        <button className="button" type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Creating..." : "Sign up"}
        </button>
      </form>
      <div className="auth-switch">
        Already have an account?{" "}
        <Link className="link" to="/login">
          Login
        </Link>
      </div>
    </div>
  );
};
