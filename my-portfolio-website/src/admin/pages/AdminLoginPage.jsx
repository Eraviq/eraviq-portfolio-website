import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Eye, EyeOff } from "lucide-react";
import { auth, isFirebaseConfigured } from "../../firebase/firebase";
import { useAdminAuth } from "../hooks/useAdminAuth";
import "../styles/admin.css";

export default function AdminLoginPage() {
  const { user, isAdmin, loading, configured, authorizationStatus, logout } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user && isAdmin) navigate("/admin", { replace: true });
  }, [isAdmin, loading, navigate, user]);

  if (!configured || !isFirebaseConfigured) return <main className="admin-login"><section className="admin-login-card"><h1>Firebase setup required</h1><p>Add your existing Firebase Web App values to the local environment before signing in.</p><a href="/">Return to portfolio</a></section></main>;

  const authorizationError = user && !loading && !isAdmin
    ? authorizationStatus === "unavailable"
      ? "You signed in, but Firestore could not verify admin access. Check connectivity and confirm firestore.rules are deployed."
      : authorizationStatus === "missing"
        ? `You signed in successfully, but admins/${user.uid} does not exist. Create that document with role: "admin" in Firestore.`
        : `You signed in successfully, but admins/${user.uid} is not authorized. Set role to "admin" (and remove enabled: false) in Firestore.`
    : "";

  const submit = async (event) => {
    event.preventDefault(); setError(""); setSubmitting(true);
    try { await signInWithEmailAndPassword(auth, email.trim(), password); }
    catch (authError) {
      if (["auth/invalid-credential", "auth/user-not-found", "auth/wrong-password"].includes(authError.code)) setError("Email or password is incorrect.");
      else if (authError.code === "auth/too-many-requests") setError("Too many sign-in attempts. Wait a little and try again.");
      else if (authError.code === "auth/network-request-failed") setError("Could not reach Firebase Authentication. Check your connection and try again.");
      else setError("Sign-in failed. Check your details and try again.");
    }
    finally { setSubmitting(false); }
  };
  const displayedError = error || authorizationError;
  const checkingAccess = Boolean(user && loading);

  return <main className="admin-login"><form className="admin-login-card" onSubmit={submit}>
    <a className="admin-brand admin-brand--login" href="/" aria-label="ERAVIQ home"><img className="admin-logo" src="/logo.png" alt="ERAVIQ"/><span>ADMIN</span></a><h1>Sign in</h1><p>Manage your studio portfolio.</p>
    <label htmlFor="admin-email">Email<input id="admin-email" autoComplete="username" type="email" required value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} /></label>
    <label htmlFor="admin-password">Password</label>
    <div className="admin-password-field"><input id="admin-password" autoComplete="current-password" type={showPassword ? "text" : "password"} required value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} /><button type="button" className="admin-password-toggle" aria-label={showPassword ? "Hide password" : "Show password"} title={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}>{showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}</button></div>
    {displayedError && <p className="admin-error" role="alert">{displayedError}</p>}
    {authorizationError && <button className="admin-login-signout" type="button" onClick={() => logout()}>Sign out of this account</button>}
    <button className="admin-primary" disabled={submitting || checkingAccess}>{submitting ? "Signing inâ€¦" : checkingAccess ? "Checking admin accessâ€¦" : "Sign in"}</button>
    <a href="/">Return to portfolio</a>
  </form></main>;
}


