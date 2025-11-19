import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginInput } from "../../validation/authSchemas";
import { useMutation } from "@tanstack/react-query";
import { loginRequest } from "../../api/auth";
import { useAuthStore } from "../../store/authStore";
import { Link, useNavigate } from "react-router-dom";

export const LoginPage = () => {
  const navigate = useNavigate();
  const hydrate = useAuthStore((s) => s.hydrate);
  const setAuth = useAuthStore((s) => s.setAuth);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema)
  });

  const mutation = useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      setAuth(data);
      navigate("/todos");
    },
    onError: (err: any) => {
      const message = err?.response?.data?.message || "Unable to login";
      setServerError(message);
    }
  });

  const onSubmit = (values: LoginInput) => {
    setServerError(null);
    mutation.mutate(values);
  };

  return (
    <div>
      <h1 style={{ marginBottom: "1rem" }}>Login</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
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
          {mutation.isPending ? "Logging in..." : "Login"}
        </button>
      </form>
      <div className="auth-switch">
        <div>
          New here? <Link className="link" to="/signup">Create an account</Link>
        </div>
        <div style={{ marginTop: "0.25rem" }}>
          Forgot password? <Link className="link" to="/forgot-password">Reset it</Link>
        </div>
      </div>
    </div>
  );
};
