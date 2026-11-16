import AuthProvider from "./auth/AuthProvider";
import ProtectedRoute from "./auth/ProtectedRoute";
import AdminLayout from "./AdminLayout";

export default function AdminRoute() {
  return <AuthProvider><ProtectedRoute><AdminLayout /></ProtectedRoute></AuthProvider>;
}
