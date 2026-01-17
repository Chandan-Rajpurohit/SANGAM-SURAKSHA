import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

export default function RoleRoute({ allow = [], children }) {
  const user = useAuthStore((s) => s.user);
  const role = user?.role;
  if (!role) return <Navigate to="/auth" replace />;
  return allow.includes(role) ? children : <Navigate to="/dashboard" replace />;
}
