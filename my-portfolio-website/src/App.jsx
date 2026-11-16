import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { BrowserRouter, matchRoutes, useLocation, useRoutes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import PageLoader from "./components/ui/PageLoader";
import NotFoundPage from "./pages/NotFoundPage";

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
  // Keep the fallback outside Layout so it has no navbar or footer.
  { path: "*", element: <NotFoundPage /> },
];

function AppContent() {
  const location = useLocation();
  const [routeReady, setRouteReady] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const matches = matchRoutes(routes, location);
  const isNotFound = matches?.[matches.length - 1]?.route.path === "*";

  const markRouteReady = useCallback(() => setRouteReady(true), []);
  const finishIntro = useCallback(() => setIntroComplete(true), []);

  useEffect(() => {
    markRouteReady();
  }, [markRouteReady]);

  const routeElement = useRoutes(routes);

  return (
    <>
      <div
        className="app-route-content"
        inert={!introComplete && !isNotFound}
        aria-hidden={!introComplete && !isNotFound}
      >
        <Suspense fallback={null}>{routeElement}</Suspense>
      </div>
      {!introComplete && !isNotFound && (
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
