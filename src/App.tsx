/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LoginModal } from './components/LoginModal';
import { MobileDrawer } from './components/MobileDrawer';
import { SubjectModal, type SubjectModalTab } from './components/SubjectModal';
import { SubjectsSection } from './components/SubjectsSection';
import { WhyLearnSection } from './components/WhyLearnSection';
import { SUBJECT_TRACKS, type SubjectKey } from './data/subjects';

const THEME_STORAGE_KEY = 'vlsi-hub-theme';
const USER_STORAGE_KEY = 'vlsi-hub-user';
const PROGRESS_STORAGE_KEY = 'vlsi-hub-completed-modules';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [userEmail, setUserEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(USER_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activeSubject, setActiveSubject] = useState<{
    key: SubjectKey;
    tab: SubjectModalTab;
  } | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSignIn = (email: string) => {
    setUserEmail(email);
    try {
      localStorage.setItem(USER_STORAGE_KEY, email);
    } catch {
      // Ignore storage failures
    }
  };

  const handleSignOut = () => {
    setUserEmail(null);
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  const handleToggleModuleComplete = (moduleId: string) => {
    setCompletedModuleIds((prev) => {
      const next = prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId];
      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage failures
      }
      return next;
    });
  };

  const totalTopicsCount = SUBJECT_TRACKS.reduce(
    (sum, track) => sum + track.modules.length,
    0,
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface transition-colors duration-250">
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        userEmail={userEmail}
        completedCount={completedModuleIds.length}
        totalTopicsCount={totalTopicsCount}
      />

      <main className="flex-1">
        <HeroSection
          onGetStarted={() => setActiveSubject({ key: 'dld', tab: 'lab' })}
        />
        <SubjectsSection
          completedModuleIds={completedModuleIds}
          onExploreSubject={(key) => setActiveSubject({ key, tab: 'syllabus' })}
        />
        <WhyLearnSection />
      </main>

      <Footer
        onOpenResource={(key, tab = 'syllabus') => setActiveSubject({ key, tab })}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <SubjectModal
        subjectKey={activeSubject?.key ?? null}
        initialTab={activeSubject?.tab}
        completedModuleIds={completedModuleIds}
        onToggleModuleComplete={handleToggleModuleComplete}
        onClose={() => setActiveSubject(null)}
      />

      <LoginModal
        isOpen={isLoginOpen}
        userEmail={userEmail}
        completedModuleIds={completedModuleIds}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onClose={() => setIsLoginOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenLogin={() => setIsLoginOpen(true)}
        userEmail={userEmail}
      />
    </div>
  );
}
