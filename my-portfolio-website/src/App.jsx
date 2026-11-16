import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import PageLoader from "./components/ui/PageLoader";

// Lazy-loaded pages for optimized bundle size & Lighthouse performance
const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function RouteContent({ onReady }) {
  useEffect(() => {
    onReady();
  }, [onReady]);

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:slug" element={<ProjectDetailPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  const [routeReady, setRouteReady] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const markRouteReady = useCallback(() => setRouteReady(true), []);
  const finishIntro = useCallback(() => setIntroComplete(true), []);

  return (
    <BrowserRouter>
      <div
        className="app-route-content"
        inert={!introComplete}
        aria-hidden={!introComplete}
      >
        <Suspense fallback={null}>
          <RouteContent onReady={markRouteReady} />
        </Suspense>
      </div>
      {!introComplete && (
        <PageLoader
          routeReady={routeReady}
          onComplete={finishIntro}
        />
      )}
    </BrowserRouter>
  );
}
