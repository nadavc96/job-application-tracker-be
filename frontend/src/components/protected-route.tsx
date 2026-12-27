import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export function ProtectedRoute() {
  const { accessToken, initializing } = useAuth();

  if (initializing) return null;
  return accessToken ? <Outlet /> : <Navigate to="/login" replace />;
}

export function PublicRoute() {
  const { accessToken, initializing } = useAuth();

  if (initializing) return null;
  return accessToken ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
