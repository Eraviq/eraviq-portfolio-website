import { useCallback, useEffect, useMemo, useState } from "react";
import { browserSessionPersistence, onAuthStateChanged, setPersistence, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db, isFirebaseConfigured } from "../../firebase/firebase";
import { AuthContext } from "./authContext";

const SESSION_KEY = "eraviq-admin-auth-session";
const hasSessionMarker = () => {
  try { return window.sessionStorage.getItem(SESSION_KEY) === "active"; }
  catch { return false; }
};

export const markAdminSessionActive = () => {
  try { window.sessionStorage.setItem(SESSION_KEY, "active"); }
  catch { /* Firebase session persistence still limits this to the browser session. */ }
};

export const clearAdminSessionMarker = () => {
  try { window.sessionStorage.removeItem(SESSION_KEY); }
  catch { /* Ignore unavailable session storage. */ }
};

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authorizationStatus, setAuthorizationStatus] = useState("signed-out");
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [retryVersion, setRetryVersion] = useState(0);

  const retry = useCallback(() => {
    if (auth?.currentUser) {
      setAuthorizationStatus("checking");
      setLoading(true);
      setRetryVersion((version) => version + 1);
    }
  }, []);

  useEffect(() => {
    if (!auth || !db) return undefined;
    let active = true;
    let currentUser = null;
    let authUnsubscribe = () => {};

    const verify = async (nextUser) => {
      if (!active || !nextUser) return;
      if (!navigator.onLine) {
        setIsAdmin(false);
        setAuthorizationStatus("offline");
        setLoading(false);
        return;
      }
      setIsAdmin(false);
      setAuthorizationStatus("checking");
      setLoading(true);
      let timeoutId;
      try {
        const adminDoc = await Promise.race([
          getDoc(doc(db, "admins", nextUser.uid)),
          new Promise((_, reject) => { timeoutId = window.setTimeout(() => reject(new Error("verification-timeout")), 12000); }),
        ]);
        if (!active || auth.currentUser?.uid !== nextUser.uid) return;
        const data = adminDoc.exists() ? adminDoc.data() : {};
        const authorized = (data.role === "admin" && data.enabled !== false) || (!data.role && data.enabled === true);
        setIsAdmin(authorized);
        setAuthorizationStatus(authorized ? "authorized" : adminDoc.exists() ? "denied" : "missing");
      } catch {
        if (active && auth.currentUser?.uid === nextUser.uid) {
          setIsAdmin(false);
          setAuthorizationStatus(navigator.onLine ? "unavailable" : "offline");
        }
      } finally {
        window.clearTimeout(timeoutId);
        if (active && auth.currentUser?.uid === nextUser.uid) setLoading(false);
      }
    };

    const handleOffline = () => {
      if (!currentUser) return;
      setIsAdmin(false);
      setAuthorizationStatus("offline");
      setLoading(false);
    };
    const handleOnline = () => { if (currentUser) verify(currentUser); };
    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    setPersistence(auth, browserSessionPersistence).then(() => {
      if (!active) return;
      authUnsubscribe = onAuthStateChanged(auth, async (nextUser) => {
        if (nextUser && !hasSessionMarker()) {
          currentUser = null;
          setUser(null);
          setIsAdmin(false);
          setAuthorizationStatus("signed-out");
          setLoading(false);
          await signOut(auth);
          return;
        }
        currentUser = nextUser;
        setUser(nextUser);
        if (!nextUser) {
          setIsAdmin(false);
          setAuthorizationStatus("signed-out");
          setLoading(false);
          return;
        }
        verify(nextUser);
      });
    }).catch(() => {
      if (active) {
        setAuthorizationStatus("unavailable");
        setLoading(false);
      }
    });

    return () => {
      active = false;
      authUnsubscribe();
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, [retryVersion]);

  const value = useMemo(() => ({
    user,
    isAdmin,
    authorizationStatus,
    loading,
    configured: isFirebaseConfigured,
    retry,
    logout: () => { clearAdminSessionMarker(); return auth ? signOut(auth) : Promise.resolve(); },
  }), [user, isAdmin, authorizationStatus, loading, retry]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
