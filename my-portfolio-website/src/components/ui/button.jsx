import { SpaceIcon } from "lucide-react";
import "./button.css";

const Button = ({
  text,
  onClick,
  type = "button",
  variant = "",
  disabled = false,
  fwidth = "",
  fmw = "",
  mtop = "",
  icon,
  padding = "",
  blink = false,
  loading = false,
  loadingText,
}) => {
  return (
    <button
      className={`btn ${variant} ${mtop} ${fwidth} ${padding}  ${blink ? "blink-btn" : ""} ${fmw}`}
      onClick={onClick}
      type={type}
      disabled={loading}
    >
      {loading ? (
        <>
          <span className="spinner"></span>
          {loadingText}
        </>
      ) : (
        <>
          {icon && <div className="eye-icon">{icon}</div>}
          <div>{text} </div>
        </>
      )}
    </button>
  );
};

export default Button;
