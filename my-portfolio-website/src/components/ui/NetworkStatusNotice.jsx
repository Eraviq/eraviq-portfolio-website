import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";

function getNetworkMessage() {
  if (!navigator.onLine) return "No internet connection";
  const connection =
    navigator.connection ||
    navigator.mozConnection ||
    navigator.webkitConnection;
  if (
    connection &&
    (connection.effectiveType === "2g" ||
      connection.effectiveType === "slow-2g" ||
      connection.rtt > 700)
  ) {
    return "Slow connection. Waiting for content…";
  }
  return "";
}

export default function NetworkStatusNotice() {
  const [message, setMessage] = useState(() => getNetworkMessage());

  useEffect(() => {
    let hideTimer;
    const update = () => {
      window.clearTimeout(hideTimer);
      const nextMessage = getNetworkMessage();
      if (nextMessage) setMessage(nextMessage);
      else hideTimer = window.setTimeout(() => setMessage(""), 450);
    };
    const connection =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    connection?.addEventListener?.("change", update);
    return () => {
      window.clearTimeout(hideTimer);
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
      connection?.removeEventListener?.("change", update);
    };
  }, []);

  return (
    <div
      className={`network-status-notice${message ? " is-visible" : ""}`}
      role="status"
      aria-live="polite"
      aria-hidden={!message}
    >
      <WifiOff size={16} aria-hidden="true" />
      <span>{message || "Connection restored"}</span>
    </div>
  );
}
