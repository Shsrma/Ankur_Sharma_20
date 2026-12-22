import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import CursorGlow from './components/CursorGlow';
import PageTransitionLoader from './components/PageTransitionLoader';
import ScrollManager from './components/ScrollManager';
import MobileBottomNav from './components/MobileBottomNav';
import Index from './pages/Index';
import About from './pages/About';
import Experience from './pages/Experience';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Certifications from './pages/Certifications';
import Education from './pages/Education';
import Achievements from './pages/Achievements';
import Activity from './pages/Activity';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';
import { Analytics } from '@vercel/analytics/react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => {
  useEffect(() => {
    // Set theme with SSR/test guard: 'dark' | 'twilight' | 'light'
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const savedTheme = window.localStorage.getItem('theme');
        document.documentElement.classList.remove('dark', 'twilight');

        if (savedTheme === 'twilight') {
          document.documentElement.classList.add('twilight');
        } else if (savedTheme === 'light') {
          // Light mode uses :root variables
        } else {
          // Default to dark mode
          document.documentElement.classList.add('dark');
          if (!savedTheme) {
            window.localStorage.setItem('theme', 'dark');
          }
        }
      }
    } catch {
      // Fallback to dark mode if localStorage is unavailable
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('twilight');
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollManager />
            <PageTransitionLoader />
            <div className="relative min-h-screen pb-bottom-nav">
              <ParticleBackground />
              <CursorGlow />
              <Analytics />
              <Navbar />
              <main className="relative z-10">
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/experience" element={<Experience />} />
                  <Route path="/skills" element={<Skills />} />
                  <Route path="/tech-arsenal" element={<Skills />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/certifications" element={<Certifications />} />
                  <Route path="/education" element={<Education />} />
                  <Route path="/achievements" element={<Achievements />} />
                  <Route path="/activity" element={<Activity />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </div>
            <MobileBottomNav />
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;
