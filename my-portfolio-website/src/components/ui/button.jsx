import "./button.css";

const Button = ({
  text,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
}) => {
  return (
    <button
      className={`btn ${variant}`}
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
