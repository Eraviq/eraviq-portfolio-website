import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db, isFirebaseConfigured } from "../../firebase/firebase";

import { AuthContext } from "./authContext";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authorizationStatus, setAuthorizationStatus] = useState("signed-out");
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!auth || !db) return undefined;
    return onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setIsAdmin(false);
      if (!nextUser) {
        setAuthorizationStatus("signed-out");
        setLoading(false);
        return;
      }
      setLoading(true);
      setAuthorizationStatus("checking");
      try {
        const adminDoc = await getDoc(doc(db, "admins", nextUser.uid));
        if (auth.currentUser?.uid !== nextUser.uid) return;
        const adminData = adminDoc.exists() ? adminDoc.data() : {};
        const hasRole = adminData.role === "admin" && adminData.enabled !== false;
        const legacyEnabled = !adminData.role && adminData.enabled === true;
        const authorized = hasRole || legacyEnabled;
        setIsAdmin(authorized);
        setAuthorizationStatus(authorized ? "authorized" : adminDoc.exists() ? "denied" : "missing");
      } catch {
        if (auth.currentUser?.uid === nextUser.uid) {
          setIsAdmin(false);
          setAuthorizationStatus("unavailable");
        }
      } finally {
        if (auth.currentUser?.uid === nextUser.uid) setLoading(false);
      }
    });
  }, []);

  const value = useMemo(() => ({
    user,
    isAdmin,
    authorizationStatus,
    loading,
    configured: isFirebaseConfigured,
    logout: () => auth ? signOut(auth) : Promise.resolve(),
  }), [user, isAdmin, authorizationStatus, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
