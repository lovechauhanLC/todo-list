import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/authStore";
import { LoginPage } from "./pages/auth/LoginPage";
import { SignupPage } from "./pages/auth/SignupPage";
import { ForgotPasswordPage } from "./pages/auth/ForgotPasswordPage";
import { ResetPasswordPage } from "./pages/auth/ResetPasswordPage";
import { TodoPage } from "./pages/todos/TodoPage";
import { Layout } from "./components/Layout";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const token = useAuthStore((s) => s.token);
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-title">INTELLISQR TODO</div>
        <div>
          {user ? (
            <>
              <span style={{ fontSize: "0.85rem", marginRight: "0.75rem" }}>
                {user.name}
              </span>
              <button className="button button-secondary" onClick={logout}>
                Logout
              </button>
            </>
          ) : null}
        </div>
      </header>
      <main className="app-main">
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/todos" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route
              path="/todos"
              element={
                <ProtectedRoute>
                  <TodoPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/todos" replace />} />
          </Routes>
        </Layout>
      </main>
    </div>
  );
}

export default App;
