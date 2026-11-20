export const SESSION_KEY = "eraviq-admin-auth-session";
export const SESSION_STARTED_KEY = "eraviq-admin-session-started-at";

export const markAdminSessionActive = () => {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "active");
    window.sessionStorage.setItem(SESSION_STARTED_KEY, String(Date.now()));
  } catch {
    // Firebase session persistence still limits this to the browser session.
  }
};

export const clearAdminSessionMarker = () => {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
    window.sessionStorage.removeItem(SESSION_STARTED_KEY);
  } catch {
    // Ignore unavailable session storage.
  }
};
