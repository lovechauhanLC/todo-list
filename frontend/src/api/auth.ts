import { api } from "./client";

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export const signupRequest = async (payload: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthResponse> => {
  const { data } = await api.post<AuthResponse>("/api/auth/signup", payload);
  return data;
};

export const loginRequest = async (payload: {
  email: string;
  password: string;
}): Promise<AuthResponse> => {
  const { data } = await api.post<AuthResponse>("/api/auth/login", payload);
  return data;
};

export const forgotPasswordRequest = async (payload: {
  email: string;
}): Promise<{ message: string; resetToken?: string }> => {
  const { data } = await api.post("/api/auth/forgot-password", payload);
  return data;
};

export const resetPasswordRequest = async (payload: {
  token: string;
  password: string;
}): Promise<{ message: string }> => {
  const { data } = await api.post("/api/auth/reset-password", payload);
  return data;
};
