import { Navigate } from "react-router-dom";
import { useIsAuthenticated } from "@/stores/authStore";

export function ProtectedRoute({ children }) {
  const isAuthenticated = useIsAuthenticated();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
