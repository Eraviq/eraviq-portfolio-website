import { Home, Compass } from "lucide-react";
import Button from "../components/ui/button";
import "./NotFoundPage.css";

export default function NotFoundPage() {
  return (
    <div className="not-found-root">
      <div className="not-found-card card-blur animate-fade-in">
        <span className="error-code">404</span>
        <h1 className="error-title">Page Not Found</h1>
        <p className="error-desc">
          The requested route does not exist or has been relocated within the ERAVIQ Studio directory.
        </p>

        <div className="not-found-btn-row">
          <Button
            to="/"
            text="Return Home"
            variant="accent"
            size="md"
            icon={<Home size={16} />}
          />
          <Button
            to="/projects"
            text="Browse Portfolio"
            variant="outline"
            size="md"
            icon={<Compass size={16} />}
          />
        </div>
      </div>
    </div>
  );
}
