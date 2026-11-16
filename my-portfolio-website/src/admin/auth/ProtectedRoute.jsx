import { Navigate } from "react-router-dom";
import { useAdminAuth } from "../hooks/useAdminAuth";

export default function ProtectedRoute({ children }) {
  const { user, isAdmin, loading, configured, authorizationStatus } = useAdminAuth();
  if (!configured) return <main className="admin-message"><h1>Admin setup required</h1><p>Set the Firebase Web App environment variables to enable the dashboard.</p></main>;
  if (loading) return <main className="admin-message" aria-live="polite">Checking admin sessionâ€¦</main>;
  if (!user) return <Navigate to="/admin/login" replace />;
  if (!isAdmin) return <main className="admin-message"><h1>Access not enabled</h1><p>This account is not authorized to manage ERAVIQ projects.</p>{authorizationStatus === "missing" && <p>Create <code>admins/{user.uid}</code> in Firestore with <code>role: "admin"</code>.</p>}{authorizationStatus === "unavailable" && <p>Admin access could not be checked. Confirm Firestore is reachable and its security rules are deployed.</p>}</main>;
  return children;
}

