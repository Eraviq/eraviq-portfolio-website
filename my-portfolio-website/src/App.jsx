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

const publicPageMetadata = {
  "/": {
    title: "ERAVIQ Creative Studio | Branding, Web Design & Motion",
    description: "ERAVIQ is a creative studio led by Clement Timothy, creating distinctive brand identities, websites, graphic design, motion graphics, and cinematic video for ambitious businesses.",
  },
  "/about": {
    title: "About ERAVIQ | Creative Director Clement Timothy",
    description: "Meet Clement Timothy and learn about ERAVIQ, a creative studio building distinctive brands and digital experiences.",
  },
  "/services": {
    title: "Creative Services | ERAVIQ Studio",
    description: "Explore ERAVIQ's brand identity, graphic design, web development, motion graphics, and video editing services.",
  },
  "/projects": {
    title: "Selected Projects | ERAVIQ Creative Studio",
    description: "Explore selected brand identity, design, web, and motion projects by ERAVIQ Creative Studio.",
  },
  "/contact": {
    title: "Contact ERAVIQ | Start a Creative Project",
    description: "Get in touch with ERAVIQ Creative Studio to discuss branding, web design, graphic design, motion, or video projects.",
  },
};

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
    const openGraphUrl = document.querySelector('meta[property="og:url"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    let canonical = document.querySelector('link[rel="canonical"]');
    let robots = document.querySelector('meta[name="robots"]');

    if (!originalMetadata.current) {
      originalMetadata.current = {
        title: document.title,
        description: description?.content,
        themeColor: themeColor?.content,
        openGraphTitle: openGraphTitle?.content,
        openGraphDescription: openGraphDescription?.content,
        openGraphUrl: openGraphUrl?.content,
        twitterTitle: twitterTitle?.content,
        twitterDescription: twitterDescription?.content,
        canonical: canonical?.href,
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
      if (openGraphUrl) openGraphUrl.content = window.location.href;
      canonical?.remove();
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.append(robots);
      }
      robots.content = "noindex, nofollow";
    } else {
      const page = publicPageMetadata[location.pathname]
        || (location.pathname.startsWith("/projects/") ? {
          title: "Project Case Study | ERAVIQ Creative Studio",
          description: "View a selected creative project by ERAVIQ Creative Studio.",
        } : null);
      if (page) {
        document.title = page.title;
        if (description) description.content = page.description;
        if (openGraphTitle) openGraphTitle.content = page.title;
        if (openGraphDescription) openGraphDescription.content = page.description;
        if (twitterTitle) twitterTitle.content = page.title;
        if (twitterDescription) twitterDescription.content = page.description;
        const canonicalUrl = `https://eraviq.vercel.app${location.pathname}`;
        if (openGraphUrl) openGraphUrl.content = canonicalUrl;
        if (!canonical) {
          canonical = document.createElement("link");
          canonical.rel = "canonical";
          document.head.append(canonical);
        }
        canonical.href = canonicalUrl;
        robots?.remove();
      } else {
        document.title = "Page Not Found | ERAVIQ Creative Studio";
        canonical?.remove();
        if (!robots) {
          robots = document.createElement("meta");
          robots.name = "robots";
          document.head.append(robots);
        }
        robots.content = "noindex, nofollow";
      }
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
