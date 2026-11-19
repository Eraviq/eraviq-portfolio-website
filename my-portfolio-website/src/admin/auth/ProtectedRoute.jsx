import { Navigate } from "react-router-dom";
import { AlertTriangle, LoaderCircle, WifiOff } from "lucide-react";
import { useAdminAuth } from "../hooks/useAdminAuth";

export default function ProtectedRoute({ children }) {
  const { user, isAdmin, loading, configured, authorizationStatus, retry } = useAdminAuth();
  if (!configured) return <main className="admin-message"><h1>Admin setup required</h1><p>Set your Firebase Web App values before signing in.</p></main>;
  if (loading || authorizationStatus === "checking") return <main className="admin-auth-state" role="status"><section className="admin-auth-card"><LoaderCircle className="admin-auth-icon is-spinning" size={34} aria-hidden="true"/><h1>Verifying administrator access</h1><p>Please wait while we securely check your account.</p><div className="admin-auth-progress"><span/></div></section></main>;
  if (!user) return <Navigate to="/admin/login" replace state={{ from: `${window.location.pathname}${window.location.search}` }} />;
  if (authorizationStatus === "offline" || authorizationStatus === "unavailable") {
    const offline = authorizationStatus === "offline";
    return <main className="admin-auth-state"><section className="admin-auth-card"><div className="admin-auth-icon-wrap"><span className="admin-auth-icon-halo"/><div className="admin-auth-icon-box">{offline ? <WifiOff size={28} aria-hidden="true"/> : <AlertTriangle size={28} aria-hidden="true"/>}</div></div><p className="admin-auth-eyebrow">ADMIN ACCESS</p><h1>{offline ? "No Internet Connection" : "Server temporarily unavailable"}</h1><p>{offline ? "We couldn't verify your administrator access because your device is currently offline. Please reconnect to continue." : "We couldn't reach the authorization service. Your administrator access has not been confirmed yet."}</p><button className="admin-primary" type="button" onClick={retry} disabled={loading}>{loading ? "Checking…" : "Retry"}</button><span className="admin-auth-auto-retry">We'll retry automatically when your connection returns.</span></section></main>;
  }
  if (!isAdmin) return <main className="admin-auth-state"><section className="admin-auth-card"><div className="admin-auth-icon-box admin-auth-icon-box--denied"><AlertTriangle size={28} aria-hidden="true"/></div><p className="admin-auth-eyebrow">ADMIN ACCESS</p><h1>Access not enabled</h1><p>This account is not authorized to manage ERAVIQ projects.</p></section></main>;
  return children;
}
