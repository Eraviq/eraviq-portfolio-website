import logo from "../../assets/images/Logo.png";

export default function AdminBrandLogo({ className = "admin-logo", ...props }) {
  return <img className={className} src={logo} alt="ERAVIQ" decoding="async" fetchPriority="high" {...props} />;
}
