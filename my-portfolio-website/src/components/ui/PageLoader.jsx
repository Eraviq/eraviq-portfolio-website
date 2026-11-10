import "./PageLoader.css";

export default function PageLoader() {
  return (
    <div className="page-loader-screen" role="status" aria-label="Loading page content">
      <div className="loader-inner-ring">
        <div className="loader-spinner" />
        <span className="loader-brand">ERAVIQ</span>
      </div>
    </div>
  );
}
