import { Link } from "react-router-dom";
import "./button.css";

const Button = ({
  text,
  children,
  onClick,
  type = "button",
  variant = "primary", // primary | accent | outline | ghost
  size = "md", // sm | md | lg
  disabled = false,
  loading = false,
  loadingText = "Loading...",
  icon,
  iconPosition = "left",
  to,
  href,
  className = "",
  target,
  rel,
  ariaLabel,
  ...rest
}) => {
  const content = (
    <>
      {loading ? (
        <>
          <span className="btn-spinner" aria-hidden="true" />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          {icon && iconPosition === "left" && (
            <span className="btn-icon-wrap" aria-hidden="true">
              {icon}
            </span>
          )}
          <span className="btn-text">{children || text}</span>
          {icon && iconPosition === "right" && (
            <span className="btn-icon-wrap" aria-hidden="true">
              {icon}
            </span>
          )}
        </>
      )}
    </>
  );

  const combinedClasses = `btn-premium btn-${variant} btn-${size} ${className} ${
    loading ? "is-loading" : ""
  }`;

  if (to) {
    return (
      <Link
        to={to}
        className={combinedClasses}
        aria-label={ariaLabel || text}
        {...rest}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={combinedClasses}
        target={target || "_blank"}
        rel={rel || "noopener noreferrer"}
        aria-label={ariaLabel || text}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={combinedClasses}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel || text}
      {...rest}
    >
      {content}
    </button>
  );
};

export default Button;
