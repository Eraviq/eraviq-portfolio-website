import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { browserSessionPersistence, onAuthStateChanged, setPersistence, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { Clock3, LogOut } from "lucide-react";
import { auth, db, isFirebaseConfigured } from "../../firebase/firebase";
import { AuthContext } from "./authContext";
import {
  clearAdminSessionMarker,
  SESSION_KEY,
  SESSION_STARTED_KEY,
} from "./sessionMarkers";

const IDLE_TIMEOUT_MS = 5 * 60 * 1000;
const WARNING_DURATION_SECONDS = 30;
const MAX_SESSION_WARNING_SECONDS = 30;
// TODO: Make the maximum session lifetime configurable through admin policy.
const MAX_SESSION_MS = 60 * 60 * 1000;
const AUTH_STORAGE_KEY = /firebase|eraviq-admin-auth-session|eraviq-admin-session-started-at/i;
const SESSION_EXPIRED_MESSAGE = "Your session has expired. Please sign in again.";
const MAX_SESSION_MESSAGE = "For your security, your 1-hour admin session has ended. Please sign in again.";

const getStoredSessionStart = () => {
  try {
    const value = Number(window.sessionStorage.getItem(SESSION_STARTED_KEY));
    return Number.isFinite(value) && value > 0 ? value : null;
  } catch {
    return null;
  }
};

const ensureStoredSessionStart = () => {
  const existing = getStoredSessionStart();
  if (existing) return existing;
  const startedAt = Date.now();
  try {
    window.sessionStorage.setItem(SESSION_STARTED_KEY, String(startedAt));
  } catch {
    // In-memory timing still applies for this page session.
  }
  return startedAt;
};

const hasSessionMarker = () => {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "active";
  } catch {
    return false;
  }
};

const clearAuthenticationStorage = () => {
  if (typeof window === "undefined") return;
  ["localStorage", "sessionStorage"].forEach((storageName) => {
    try {
      const storage = window[storageName];
      for (let index = storage.length - 1; index >= 0; index -= 1) {
        const key = storage.key(index);
        if (key && AUTH_STORAGE_KEY.test(key)) storage.removeItem(key);
      }
    } catch { /* Firebase sign-out still clears its active auth persistence. */ }
  });
};

export default function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authorizationStatus, setAuthorizationStatus] = useState("signed-out");
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [retryVersion, setRetryVersion] = useState(0);
  const [sessionStartedAt, setSessionStartedAt] = useState(null);
  const [sessionWarningSeconds, setSessionWarningSeconds] = useState(null);
  const [maximumWarningSeconds, setMaximumWarningSeconds] = useState(null);
  const userUid = user?.uid;
  const sessionStartedAtRef = useRef(null);
  const sessionEndingRef = useRef(false);
  const isAdminRef = useRef(false);
  const resetIdleTimerRef = useRef(() => {});

  useLayoutEffect(() => {
    isAdminRef.current = isAdmin;
  }, [isAdmin]);

  const logout = useCallback(async () => {
    sessionEndingRef.current = true;
    clearAdminSessionMarker();
    sessionStartedAtRef.current = null;
    setSessionStartedAt(null);
    setSessionWarningSeconds(null);
    setMaximumWarningSeconds(null);
    setUser(null);
    setIsAdmin(false);
    setAuthorizationStatus("signed-out");
    setLoading(false);
    try { if (auth) await signOut(auth); }
    catch { /* Clear app state and redirect even if Firebase sign-out cannot reach the server. */ }
    clearAuthenticationStorage();
  }, []);

  const expireSession = useCallback(async (reason) => {
    if (sessionEndingRef.current) return;
    sessionEndingRef.current = true;
    await logout();
    navigate("/admin/login", {
      replace: true,
      state: { sessionMessage: reason === "maximum" ? MAX_SESSION_MESSAGE : SESSION_EXPIRED_MESSAGE },
    });
  }, [logout, navigate]);

  const retry = useCallback(() => {
    if (auth?.currentUser && !sessionEndingRef.current) {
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
      if (!active || !nextUser || sessionEndingRef.current) return;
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
        if (!active || sessionEndingRef.current || auth.currentUser?.uid !== nextUser.uid) return;
        const startedAt = sessionStartedAtRef.current;
        if (startedAt && Date.now() - startedAt >= MAX_SESSION_MS) {
          await expireSession("maximum");
          return;
        }
        const data = adminDoc.exists() ? adminDoc.data() : {};
        const authorized = (data.role === "admin" && data.enabled !== false) || (!data.role && data.enabled === true);
        setIsAdmin(authorized);
        setAuthorizationStatus(authorized ? "authorized" : adminDoc.exists() ? "denied" : "missing");
      } catch {
        if (active && !sessionEndingRef.current && auth.currentUser?.uid === nextUser.uid) {
          setIsAdmin(false);
          setAuthorizationStatus(navigator.onLine ? "unavailable" : "offline");
        }
      } finally {
        window.clearTimeout(timeoutId);
        if (active && !sessionEndingRef.current && auth.currentUser?.uid === nextUser.uid) setLoading(false);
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
        if (!active) return;
        if (!nextUser) {
          currentUser = null;
          setUser(null);
          setIsAdmin(false);
          setAuthorizationStatus("signed-out");
          setLoading(false);
          sessionStartedAtRef.current = null;
          setSessionStartedAt(null);
          setSessionWarningSeconds(null);
          setMaximumWarningSeconds(null);
          clearAdminSessionMarker();
          return;
        }

        sessionEndingRef.current = false;
        if (!hasSessionMarker()) {
          currentUser = null;
          setUser(null);
          setIsAdmin(false);
          setAuthorizationStatus("signed-out");
          setLoading(false);
          sessionStartedAtRef.current = null;
          setSessionStartedAt(null);
          clearAdminSessionMarker();
          await signOut(auth);
          return;
        }

        currentUser = nextUser;
        setUser(nextUser);
        setLoading(true);
        const startedAt = ensureStoredSessionStart();
        sessionStartedAtRef.current = startedAt;
        setSessionStartedAt(startedAt);
        if (Date.now() - startedAt >= MAX_SESSION_MS) {
          await expireSession("maximum");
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
  }, [expireSession, retryVersion]);

  useEffect(() => {
    if (!userUid || !sessionStartedAt) return undefined;
    let idleTimeoutId;
    let warningIntervalId;
    let maximumWarningTimeoutId;
    let maximumWarningIntervalId;
    let maximumTimeoutId;
    let warningActive = false;
    let maximumWarningActive = false;
    let lastContinuousActivityAt = 0;
    let idleExpiresAt = Date.now() + IDLE_TIMEOUT_MS;
    const maximumExpiresAt = sessionStartedAt + MAX_SESSION_MS;

    const clearWarning = () => {
      window.clearInterval(warningIntervalId);
      warningIntervalId = undefined;
      warningActive = false;
      setSessionWarningSeconds(null);
    };

    const updateMaximumCountdown = () => {
      const secondsRemaining = Math.max(0, Math.ceil((maximumExpiresAt - Date.now()) / 1000));
      if (secondsRemaining <= 0) {
        expireSession("maximum");
        return;
      }
      if (isAdminRef.current) setMaximumWarningSeconds(secondsRemaining);
    };

    const startMaximumWarning = () => {
      if (maximumWarningActive) return;
      if (expireIfRequired()) return;
      maximumWarningActive = true;
      if (isAdminRef.current) {
        setMaximumWarningSeconds(Math.max(1, Math.ceil((maximumExpiresAt - Date.now()) / 1000)));
      }
      maximumWarningIntervalId = window.setInterval(updateMaximumCountdown, 1000);
    };

    const expireIfRequired = () => {
      const now = Date.now();
      if (now >= maximumExpiresAt) {
        expireSession("maximum");
        return true;
      }
      if (now >= idleExpiresAt) {
        expireSession("idle");
        return true;
      }
      return false;
    };

    const updateCountdown = () => {
      const secondsRemaining = Math.max(0, Math.ceil((idleExpiresAt - Date.now()) / 1000));
      if (secondsRemaining <= 0) {
        expireSession("idle");
        return;
      }
      if (isAdminRef.current) setSessionWarningSeconds(secondsRemaining);
    };

    const startWarning = () => {
      if (expireIfRequired()) return;
      warningActive = true;
      if (isAdminRef.current) {
        setSessionWarningSeconds(Math.max(1, Math.ceil((idleExpiresAt - Date.now()) / 1000)));
      }
      warningIntervalId = window.setInterval(updateCountdown, 1000);
    };

    const scheduleIdleWarning = () => {
      window.clearTimeout(idleTimeoutId);
      idleTimeoutId = window.setTimeout(startWarning, IDLE_TIMEOUT_MS - WARNING_DURATION_SECONDS * 1000);
    };

    const resetIdleTimer = () => {
      if (expireIfRequired()) return;
      if (warningActive) clearWarning();
      idleExpiresAt = Date.now() + IDLE_TIMEOUT_MS;
      scheduleIdleWarning();
    };
    resetIdleTimerRef.current = resetIdleTimer;

    const handleActivity = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(".admin-session-warning")) return;
      if (expireIfRequired()) return;
      if (["mousemove", "scroll", "touchmove"].includes(event.type)) {
        const now = Date.now();
        if (now - lastContinuousActivityAt < 750) return;
        lastContinuousActivityAt = now;
      }
      resetIdleTimer();
    };

    const handleDeadlineCheck = () => {
      if (expireIfRequired()) return;
      if (!maximumWarningActive && Date.now() >= maximumExpiresAt - MAX_SESSION_WARNING_SECONDS * 1000) {
        startMaximumWarning();
      }
      if (!warningActive && Date.now() >= idleExpiresAt - WARNING_DURATION_SECONDS * 1000) startWarning();
    };

    const activityEvents = ["mousemove", "keydown", "click", "scroll", "touchstart", "touchmove", "touchend"];
    activityEvents.forEach((eventName) => document.addEventListener(eventName, handleActivity, { capture: true, passive: true }));
    document.addEventListener("visibilitychange", handleDeadlineCheck);
    window.addEventListener("pageshow", handleDeadlineCheck);
    scheduleIdleWarning();

    const maxRemaining = maximumExpiresAt - Date.now();
    maximumWarningTimeoutId = window.setTimeout(
      startMaximumWarning,
      Math.max(0, maxRemaining - MAX_SESSION_WARNING_SECONDS * 1000),
    );
    maximumTimeoutId = window.setTimeout(() => expireSession("maximum"), Math.max(0, maxRemaining));

    return () => {
      window.clearTimeout(idleTimeoutId);
      window.clearInterval(warningIntervalId);
      window.clearTimeout(maximumWarningTimeoutId);
      window.clearInterval(maximumWarningIntervalId);
      window.clearTimeout(maximumTimeoutId);
      activityEvents.forEach((eventName) => document.removeEventListener(eventName, handleActivity, true));
      document.removeEventListener("visibilitychange", handleDeadlineCheck);
      window.removeEventListener("pageshow", handleDeadlineCheck);
      if (resetIdleTimerRef.current === resetIdleTimer) resetIdleTimerRef.current = () => {};
    };
  }, [expireSession, sessionStartedAt, userUid]);

  const staySignedIn = useCallback(() => resetIdleTimerRef.current(), []);
  const logOutFromWarning = useCallback(async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  }, [logout, navigate]);

  const value = useMemo(() => ({
    user,
    isAdmin,
    authorizationStatus,
    loading,
    configured: isFirebaseConfigured,
    retry,
    logout,
  }), [user, isAdmin, authorizationStatus, loading, retry, logout]);

  const maximumWarningVisible = maximumWarningSeconds !== null;
  const warningCountdown = maximumWarningVisible
    ? maximumWarningSeconds
    : sessionWarningSeconds;

  return <AuthContext.Provider value={value}>
    {children}
    {warningCountdown !== null && <div className="admin-modal-backdrop admin-session-warning-backdrop">
      <section className="admin-confirm-dialog admin-session-warning" role="alertdialog" aria-modal="true" aria-labelledby="session-warning-title" aria-describedby="session-warning-message">
        <div className="admin-session-warning-icon"><Clock3 size={22} aria-hidden="true" /></div>
        <p className="admin-auth-eyebrow">SECURE ADMIN SESSION</p>
        <h2 id="session-warning-title">{maximumWarningVisible ? "Session Ending" : "Session Expiring"}</h2>
        <p id="session-warning-message">
          {maximumWarningVisible
            ? "For your security, your admin session will expire in 30 seconds because it reached the 1-hour maximum lifetime. Please sign in again."
            : "For your security, your admin session will expire in 30 seconds due to inactivity."}
        </p>
        <p className="admin-session-countdown" role="status" aria-live="polite">Signing out in <strong>{warningCountdown}</strong> seconds</p>
        <div>
          {!maximumWarningVisible && <button className="admin-secondary" type="button" onClick={logOutFromWarning}><LogOut size={15} aria-hidden="true" /> Log Out</button>}
          <button
            className={maximumWarningVisible ? "admin-secondary" : "admin-primary"}
            type="button"
            autoFocus={!maximumWarningVisible}
            onClick={maximumWarningVisible ? logOutFromWarning : staySignedIn}
          >
            {maximumWarningVisible ? "Log Out" : "Stay Signed In"}
          </button>
        </div>
      </section>
    </div>}
  </AuthContext.Provider>;
}
