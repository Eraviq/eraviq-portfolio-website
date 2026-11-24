import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LogOut, Menu, Plus, FolderKanban, X } from "lucide-react";
import { useAdminAuth } from "./hooks/useAdminAuth";
import "./styles/admin.css";
import NetworkStatusNotice from "../components/ui/NetworkStatusNotice";
import AdminBrandLogo from "./components/AdminBrandLogo";

function AdminBrand({ className, onClick }) {
  return (
    <NavLink
      to="/admin"
      className={className}
      aria-label="ERAVIQ Admin dashboard"
      onClick={onClick}
    >
      <AdminBrandLogo />
      <span>ADMIN CONSOLE</span>
    </NavLink>
  );
}

// Keep in sync with the `@media (max-width: 650px)` drawer rules in admin.css.
const MOBILE_QUERY = "(max-width: 650px)";

export default function AdminLayout() {
  const { logout, user } = useAdminAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const sidebarRef = useRef(null);
  const contentRef = useRef(null);
  const menuToggleRef = useRef(null);
  const closeButtonRef = useRef(null);

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    if (isMobileViewport) menuToggleRef.current?.focus();
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const updateViewport = () => {
      setIsMobileViewport(mediaQuery.matches);
      if (!mediaQuery.matches) setMobileMenuOpen(false);
    };
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen || !isMobileViewport) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    const content = contentRef.current;
    const previousContentOverflow = content?.style.overflow;
    document.body.style.overflow = "hidden";
    if (content) content.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileMenuOpen(false);
        menuToggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !sidebarRef.current) return;
      const focusable = sidebarRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const items = Array.from(focusable).filter(
        (item) => item.getClientRects().length > 0,
      );
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      if (content) content.style.overflow = previousContentOverflow || "";
    };
  }, [mobileMenuOpen, isMobileViewport]);

  return (
    <div className="admin-shell" data-menu-open={mobileMenuOpen}>
      <NetworkStatusNotice />
      <header className="admin-mobile-header">
        <AdminBrand className="admin-brand" onClick={closeMobileMenu} />
        <button
          ref={menuToggleRef}
          className="admin-mobile-toggle"
          type="button"
          aria-label="Admin menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="admin-sidebar"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <Menu size={20} aria-hidden="true" />
        </button>
      </header>

      <button
        className="admin-sidebar-backdrop"
        type="button"
        aria-label="Close admin navigation"
        tabIndex={mobileMenuOpen ? 0 : -1}
        onClick={closeMobileMenu}
      />

      <aside
        id="admin-sidebar"
        ref={sidebarRef}
        className="admin-sidebar"
        data-menu-open={mobileMenuOpen}
        aria-label="Admin menu"
        role={isMobileViewport ? "dialog" : undefined}
        aria-modal={isMobileViewport && mobileMenuOpen ? true : undefined}
        aria-hidden={isMobileViewport && !mobileMenuOpen ? true : undefined}
        inert={isMobileViewport && !mobileMenuOpen}
      >
        <div className="admin-sidebar-header">
          <AdminBrand
            className="admin-brand admin-sidebar-brand"
            onClick={closeMobileMenu}
          />
          <button
            ref={closeButtonRef}
            className="admin-mobile-toggle admin-drawer-close"
            type="button"
            aria-label="Close admin menu"
            onClick={closeMobileMenu}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav id="admin-navigation" aria-label="Admin navigation">
          <NavLink to="/admin" end onClick={closeMobileMenu}>
            <FolderKanban size={17} aria-hidden="true" /> Projects
          </NavLink>
          <NavLink to="/admin/projects/new" onClick={closeMobileMenu}>
            <Plus size={17} aria-hidden="true" /> New project
          </NavLink>
        </nav>
        <div className="admin-account">
          <span title={user?.email || undefined}>{user?.email}</span>
          <button type="button" onClick={handleLogout}>
            <LogOut size={16} aria-hidden="true" /> Log out
          </button>
        </div>
      </aside>
      <main ref={contentRef} className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}
