import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { currentUser, userProfile } = useAuth();

  if (!currentUser) return <Navigate to="/login" />;

  if (adminOnly && userProfile?.role !== "admin" && userProfile?.role !== "staff") {
    return <Navigate to="/dashboard" />;
  }

  return children;
}
