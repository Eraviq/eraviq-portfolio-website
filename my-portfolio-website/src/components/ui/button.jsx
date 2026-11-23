import { Link } from "react-router-dom";
import "./button.css";

const Button = ({
  text,
  children,
  onClick,
  type = "button",
  variant = "primary", // primary | accent | outline | ghost
  size = "md", // sm | md | lg (lg refine @ 360p)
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
  } ${disabled || loading ? "is-disabled" : ""}`;
  const unavailableProps = {
    "aria-disabled": disabled || loading || undefined,
    tabIndex: disabled || loading ? -1 : undefined,
  };

  if (to) {
    return (
      <Link
        to={to}
        className={combinedClasses}
        aria-label={ariaLabel || text}
        {...unavailableProps}
        onClick={
          disabled || loading ? (event) => event.preventDefault() : undefined
        }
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
        {...unavailableProps}
        onClick={
          disabled || loading ? (event) => event.preventDefault() : undefined
        }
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
      {...unavailableProps}
      {...rest}
    >
      {content}
    </button>
  );
};

export default Button;
