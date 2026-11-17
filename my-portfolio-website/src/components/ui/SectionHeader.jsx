import "./SectionHeader.css";

export default function SectionHeader({
  badge,
  titlePrefix,
  titleAccent,
  titleSuffix,
  description,
  align = "center",
  className = "",
}) {
  return (
    <div className={`section-header-block text-${align} ${className}`}>
      {badge && <span className="section-badge">{badge}</span>}
      <h2 className="section-heading">
        {titlePrefix}{" "}
        {titleAccent && <span className="accent">{titleAccent}</span>}{" "}
        {titleSuffix}
      </h2>
      {description && <p className="section-lead-text">{description}</p>}
    </div>
  );
}
