import { SpaceIcon } from "lucide-react";
import "./button.css";

const Button = ({
  text,
  onClick,
  type = "button",
  variant = "",
  disabled = false,
  fwidth = "",
  mtop = "",
  icon,
  padding = "",
  blink = false,
}) => {
  return (
    <button
      className={`btn ${variant} ${mtop} ${fwidth} ${padding}  ${blink ? "blink-btn" : ""}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {icon && <div className="eye-icon">{icon}</div>}
      {text}{" "}
    </button>
  );
};

export default Button;
