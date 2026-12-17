import { Route, Routes } from "react-router-dom";
import { SiteShell } from "@/components/site-shell";
import { ErrorBoundary } from "@/components/error-boundary";
import { NotFound } from "@/components/not-found";
import { Home } from "@/pages/home";
import { About } from "@/pages/about";
import { ProjectPage } from "@/pages/project";
import { Privacy } from "@/pages/privacy";

export default function App() {
  return (
    <SiteShell>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </SiteShell>
  );
}
