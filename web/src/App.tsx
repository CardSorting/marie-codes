import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Models } from './pages/Models';
import { ApiKeys } from './pages/ApiKeys';
import { Docs } from './pages/Docs';
import { Usage } from './pages/Usage';
import { Pricing } from './pages/Pricing';
import { Support } from './pages/Support';
import { About } from './pages/About';
import { Blog } from './pages/Blog';
import { Careers } from './pages/Careers';
import { Contact } from './pages/Contact';
import { CliAuth } from './pages/CliAuth';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { Cookies } from './pages/Cookies';
import { DocsApi } from './pages/DocsApi';
import { DocsSdks } from './pages/DocsSdks';
import { AuthProvider } from './lib/AuthContext';
import { DocsLayout } from './components/DocsLayout';
import { ProjectOverview } from './pages/docs/ProjectOverview';
import { ProjectArchitecture } from './pages/docs/ProjectArchitecture';
import { TechnicalManual } from './pages/docs/TechnicalManual';
import { AgentControlPlane } from './pages/docs/AgentControlPlane';
import { MarieTools } from './pages/docs/MarieTools';
import { KnowledgeBase } from './pages/KnowledgeBase';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="models" element={<Models />} />
              <Route path="pricing" element={<Pricing />} />

              {/* Developers Section */}
              <Route path="developers">
                <Route path="api-keys" element={<ApiKeys />} />
                <Route path="usage" element={<Usage />} />
              </Route>

              {/* Documentation Section */}
              <Route path="docs" element={<DocsLayout />}>
                <Route index element={<Docs />} />
                <Route path="api-reference" element={<DocsApi />} />
                <Route path="sdks" element={<DocsSdks />} />
                <Route path="project-overview" element={<ProjectOverview />} />
                <Route path="project-architecture" element={<ProjectArchitecture />} />
                <Route path="technical-manual" element={<TechnicalManual />} />
                <Route path="agent-control-plane" element={<AgentControlPlane />} />
                <Route path="tools" element={<MarieTools />} />
              </Route>
              <Route path="knowledge-base" element={<KnowledgeBase />} />

              {/* Company Section */}
              <Route path="company">
                <Route path="about" element={<About />} />
                <Route path="careers" element={<Careers />} />
                <Route path="contact" element={<Contact />} />
              </Route>

              {/* Legal Section */}
              <Route path="legal">
                <Route path="privacy-policy" element={<Privacy />} />
                <Route path="terms-of-service" element={<Terms />} />
                <Route path="cookie-policy" element={<Cookies />} />
              </Route>

              {/* Legacy/Redirect-like paths or direct top-level */}
              <Route path="blog" element={<Blog />} />
              <Route path="support" element={<Support />} />
              <Route path="cli-auth" element={<CliAuth />} />

              {/* Compatibility for old paths can be added here if needed, 
                  but for a "clean redesign" we update them directly */}
              <Route path="keys" element={<ApiKeys />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
