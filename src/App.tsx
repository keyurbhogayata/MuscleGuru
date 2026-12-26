import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { WelcomeModal } from './components/layout/WelcomeModal';
import { SearchModal } from './components/layout/SearchModal';
import { HomePage } from './pages/HomePage';
import { MuscleDetailPage } from './pages/MuscleDetailPage';
import { ExercisesDirectoryPage } from './pages/ExercisesDirectoryPage';
import { ExerciseDetailPage } from './pages/ExerciseDetailPage';
import { AboutPage } from './pages/AboutPage';

const WELCOME_STORAGE_KEY = 'muscleguru_welcomed_v1';

function shouldShowWelcomeOnBoot(): boolean {
  try {
    return window.localStorage.getItem(WELCOME_STORAGE_KEY) !== '1';
  } catch {
    return false;
  }
}

export function App() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(
    () => location.pathname === '/' && shouldShowWelcomeOnBoot(),
  );

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  // Global keyboard shortcuts: '/' or Ctrl/Cmd+K opens search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');

      if ((e.key === '/' && !searchOpen && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const handleCloseWelcome = (dontShowAgain: boolean) => {
    try {
      if (dontShowAgain) {
        window.localStorage.setItem(WELCOME_STORAGE_KEY, '1');
      } else {
        window.localStorage.removeItem(WELCOME_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
    setWelcomeOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenWelcome={() => setWelcomeOpen(true)} />} />
          <Route path="/exercises" element={<ExercisesDirectoryPage />} />
          <Route path="/muscles/:muscleId" element={<MuscleDetailPage />} />
          <Route path="/exercises/:slug" element={<ExerciseDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<HomePage onOpenWelcome={() => setWelcomeOpen(true)} />} />
        </Routes>
      </main>
      <Footer onOpenWelcome={() => setWelcomeOpen(true)} />

      <WelcomeModal open={welcomeOpen} onClose={handleCloseWelcome} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
export default App;
