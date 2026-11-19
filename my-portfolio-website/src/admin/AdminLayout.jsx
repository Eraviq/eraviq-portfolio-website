import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LogOut, Menu, Plus, FolderKanban, X } from "lucide-react";
import { useAdminAuth } from "./hooks/useAdminAuth";
import "./styles/admin.css";
import NetworkStatusNotice from "../components/ui/NetworkStatusNotice";

export default function AdminLayout() {
  const { logout, user } = useAdminAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const handleLogout = async () => { await logout(); navigate("/admin/login", { replace: true }); };
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return <div className="admin-shell">
    <NetworkStatusNotice />
    <aside className="admin-sidebar" data-menu-open={mobileMenuOpen}>
      <div className="admin-sidebar-header">
        <NavLink to="/admin" className="admin-brand" aria-label="ERAVIQ Admin dashboard" onClick={closeMobileMenu}>
        <img className="admin-logo" src="/logo.png" alt="ERAVIQ" />
        <span>ADMIN CONSOLE</span>
        </NavLink>
        <button className="admin-mobile-toggle" type="button" aria-label={mobileMenuOpen ? "Close admin menu" : "Open admin menu"} aria-expanded={mobileMenuOpen} aria-controls="admin-navigation" onClick={() => setMobileMenuOpen((open) => !open)}>
          {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
      <nav id="admin-navigation" aria-label="Admin navigation">
        <NavLink to="/admin" end onClick={closeMobileMenu}><FolderKanban size={17}/> Projects</NavLink>
        <NavLink to="/admin/projects/new" onClick={closeMobileMenu}><Plus size={17}/> New project</NavLink>
      </nav>
      <div className="admin-account"><span>{user?.email}</span><button type="button" onClick={handleLogout}><LogOut size={16}/> Log out</button></div>
    </aside>
    <main className="admin-content"><Outlet /></main>
  </div>;
}
