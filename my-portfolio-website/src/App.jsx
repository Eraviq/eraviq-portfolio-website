import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { BrowserRouter, matchRoutes, useLocation, useRoutes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import PageLoader from "./components/ui/PageLoader";
import NotFoundPage from "./pages/NotFoundPage";
import AdminBrandLogo from "./admin/components/AdminBrandLogo";
const AdminLoginPage = lazy(() => import("./admin/pages/AdminLoginRoute"));
const AdminRoute = lazy(() => import("./admin/AdminRoute"));
const AdminProjectsPage = lazy(() => import("./admin/pages/AdminProjectsPage"));
const AdminProjectEditorPage = lazy(() => import("./admin/pages/AdminProjectEditorPage"));

// Lazy-loaded pages for optimized bundle size & Lighthouse performance
const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "services", element: <ServicesPage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "projects/:slug", element: <ProjectDetailPage /> },
      { path: "contact", element: <ContactPage /> },
    ],
  },
  { path: "/admin/login", element: <AdminLoginPage /> },
  {
    path: "/admin",
    element: <AdminRoute />,
    children: [
      { index: true, element: <AdminProjectsPage /> },
      { path: "projects/new", element: <AdminProjectEditorPage /> },
      { path: "projects/:projectId", element: <AdminProjectEditorPage /> },
    ],
  },
  // Keep the fallback outside Layout so it has no navbar or footer.
  { path: "*", element: <NotFoundPage /> },
];

function AppContent() {
  const location = useLocation();
  const [routeReady, setRouteReady] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const originalMetadata = useRef(null);
  const matches = matchRoutes(routes, location);
  const isNotFound = matches?.[matches.length - 1]?.route.path === "*";
  const isAdminRoute = location.pathname === "/admin" || location.pathname.startsWith("/admin/");
  const isAdminDashboard = isAdminRoute && location.pathname !== "/admin/login";

  const markRouteReady = useCallback(() => setRouteReady(true), []);
  const finishIntro = useCallback(() => setIntroComplete(true), []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(markRouteReady);
    return () => window.cancelAnimationFrame(frame);
  }, [markRouteReady]);

  useEffect(() => {
    document.documentElement.classList.toggle("admin-dashboard-viewport", isAdminDashboard);
    return () => document.documentElement.classList.remove("admin-dashboard-viewport");
  }, [isAdminDashboard]);

  useEffect(() => {
    const description = document.querySelector('meta[name="description"]');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const openGraphTitle = document.querySelector('meta[property="og:title"]');
    const openGraphDescription = document.querySelector('meta[property="og:description"]');
    let robots = document.querySelector('meta[name="robots"]');

    if (!originalMetadata.current) {
      originalMetadata.current = {
        title: document.title,
        description: description?.content,
        themeColor: themeColor?.content,
        openGraphTitle: openGraphTitle?.content,
        openGraphDescription: openGraphDescription?.content,
        robots: robots?.content,
      };
    }

    if (isAdminRoute) {
      const title = location.pathname === "/admin/login" ? "ERAVIQ Admin | Sign In" : "ERAVIQ Admin Dashboard";
      const adminDescription = "ERAVIQ portfolio administration for managing project content and media.";
      document.title = title;
      if (description) description.content = adminDescription;
      if (themeColor) themeColor.content = "#090a0f";
      if (openGraphTitle) openGraphTitle.content = title;
      if (openGraphDescription) openGraphDescription.content = adminDescription;
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.append(robots);
      }
      robots.content = "noindex, nofollow";
    } else if (originalMetadata.current) {
      const original = originalMetadata.current;
      document.title = original.title;
      if (description && original.description) description.content = original.description;
      if (themeColor && original.themeColor) themeColor.content = original.themeColor;
      if (openGraphTitle && original.openGraphTitle) openGraphTitle.content = original.openGraphTitle;
      if (openGraphDescription && original.openGraphDescription) openGraphDescription.content = original.openGraphDescription;
      if (original.robots == null) robots?.remove();
      else if (robots) robots.content = original.robots;
    }
  }, [isAdminRoute, location.pathname]);

  const routeElement = useRoutes(routes);

  return (
    <>
      <div
        className="app-route-content"
        inert={!introComplete && !isNotFound && !isAdminRoute}
        aria-hidden={!introComplete && !isNotFound && !isAdminRoute}
      >
        <Suspense fallback={isAdminRoute ? <div className="admin-route-loading" role="status"><AdminBrandLogo alt="" /><span className="admin-loading-spinner" aria-hidden="true" /><span>Loading ERAVIQ Admin…</span></div> : null}>{routeElement}</Suspense>
      </div>
      {!introComplete && !isNotFound && !isAdminRoute && (
        <PageLoader routeReady={routeReady} onComplete={finishIntro} />
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
