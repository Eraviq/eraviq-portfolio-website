import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Eye, EyeOff } from "lucide-react";
import { auth, isFirebaseConfigured } from "../../firebase/firebase";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { clearAdminSessionMarker, markAdminSessionActive } from "../auth/sessionMarkers";
import AdminBrandLogo from "../components/AdminBrandLogo";
import "../styles/admin.css";

export default function AdminLoginPage() {
  const { user, isAdmin, loading, configured, authorizationStatus, logout, retry } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.from?.startsWith("/admin") ? location.state.from : "/admin";
  const sessionMessage = location.state?.sessionMessage;

  useEffect(() => {
    if (!loading && user && isAdmin) navigate(returnTo, { replace: true });
  }, [isAdmin, loading, navigate, returnTo, user]);

  if (!configured || !isFirebaseConfigured) {
    return <main className="admin-login"><section className="admin-login-card"><h1>Firebase setup required</h1><p>Add your existing Firebase Web App values to the local environment before signing in.</p><a href="/">Return to portfolio</a></section></main>;
  }

  const authorizationError = user && !loading && !isAdmin
    ? authorizationStatus === "offline"
      ? "No Internet Connection: We couldn't verify your administrator access because your device is offline. Reconnect to continue."
      : authorizationStatus === "unavailable"
        ? "Server temporarily unavailable: We couldn't reach the authorization service. Please retry in a moment."
        : authorizationStatus === "missing"
          ? `This account is signed in, but administrator access has not been configured (admins/${user.uid}).`
          : authorizationStatus === "denied"
            ? "This account is not authorized to manage ERAVIQ projects."
            : ""
    : "";

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    markAdminSessionActive();
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (authError) {
      clearAdminSessionMarker();
      if (["auth/invalid-credential", "auth/user-not-found", "auth/wrong-password"].includes(authError.code)) {
        setError("Email or password is incorrect.");
      } else if (authError.code === "auth/too-many-requests") {
        setError("Too many sign-in attempts. Wait a little and try again.");
      } else if (authError.code === "auth/network-request-failed") {
        setError("Could not reach Firebase Authentication. Check your connection and try again.");
      } else {
        setError("Sign-in failed. Check your details and try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const checkingAccess = Boolean(user && loading);
  const preparingAuth = Boolean(!user && loading);
  const connectivityIssue = user && !loading && ["offline", "unavailable"].includes(authorizationStatus);
  const displayedError = error || authorizationError;

  return <main className="admin-login"><form className="admin-login-card" onSubmit={submit}>
    <a className="admin-brand admin-brand--login" href="/" aria-label="ERAVIQ home"><AdminBrandLogo /><span>ADMIN</span></a><h1>Sign in</h1><p>Manage your studio portfolio.</p>
    <label htmlFor="admin-email">Email<input id="admin-email" autoComplete="username" type="email" required value={email} onChange={(event) => { setEmail(event.target.value); setError(""); }} /></label>
    <label htmlFor="admin-password">Password</label>
    <div className="admin-password-field"><input id="admin-password" autoComplete="current-password" type={showPassword ? "text" : "password"} required value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} /><button type="button" className="admin-password-toggle" aria-label={showPassword ? "Hide password" : "Show password"} title={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}>{showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}</button></div>
    {sessionMessage && <p className="admin-auth-inline-notice" role="status">{sessionMessage}</p>}
    {preparingAuth && <div className="admin-login-checking" role="status"><span className="admin-loading-spinner" aria-hidden="true"/> Preparing secure sign-in…</div>}
    {checkingAccess && <div className="admin-login-checking" role="status"><span className="admin-loading-spinner" aria-hidden="true"/> Checking administrator access…</div>}
    {displayedError && <p className={connectivityIssue ? "admin-auth-inline-notice" : "admin-error"} role="alert">{displayedError}</p>}
    {connectivityIssue && <button className="admin-secondary" type="button" onClick={retry}>Retry verification</button>}
    {authorizationError && <button className="admin-login-signout" type="button" onClick={() => logout()}>Sign out of this account</button>}
    <button className="admin-primary" disabled={submitting || loading}>{submitting ? "Signing in…" : checkingAccess ? "Checking admin access…" : "Sign in"}</button>
    <a href="/">Return to portfolio</a>
  </form></main>;
}
