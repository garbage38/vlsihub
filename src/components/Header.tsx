import { Cpu, LogIn, Menu, Moon, Sun, UserCheck } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenLogin: () => void;
  onOpenMobileMenu: () => void;
  userEmail: string | null;
  completedCount: number;
  totalTopicsCount: number;
}

export function Header({
  theme,
  onToggleTheme,
  onOpenLogin,
  onOpenMobileMenu,
  userEmail,
  completedCount,
  totalTopicsCount,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-page-margin h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded"
        >
          <span className="w-9 h-9 rounded bg-light-primary dark:bg-dark-primary-container text-light-on-primary dark:text-dark-on-primary-container inline-flex items-center justify-center shrink-0">
            <Cpu className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-title text-[20px] leading-[28px] font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
            VLSI HUB
          </span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6"
        >
          <a
            href="#home"
            className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Home
          </a>
          <a
            href="#subjects"
            className="font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Subjects
          </a>
          <a
            href="#about"
            className="font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#resources"
            className="font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Resources
          </a>
          <a
            href="#contact"
            className="font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Primary Action & Utilities */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface transition-colors duration-150 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenLogin}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold transition-colors duration-150 hover:bg-light-primary-container dark:hover:bg-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue whitespace-nowrap shrink-0"
          >
            {userEmail ? (
              <>
                <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="max-w-[140px] truncate tabular-nums">
                  {userEmail.split('@')[0]} · {completedCount}/{totalTopicsCount}
                </span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Login</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex md:hidden items-center justify-center w-11 h-11 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface transition-colors duration-150 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
