import "./button.css";

const Button = ({
  text,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  fwidth = "",
  mtop = "",
}) => {
  return (
    <button
      className={`btn ${variant} ${mtop} ${fwidth}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {" "}
      {text}{" "}
    </button>
  );
};

export default Button;
