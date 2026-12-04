import { useEffect } from 'react';
import { LogIn, UserCheck, X } from 'lucide-react';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLogin: () => void;
  userEmail: string | null;
}

export function MobileDrawer({
  isOpen,
  onClose,
  onOpenLogin,
  userEmail,
}: MobileDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#subjects', label: 'Subjects' },
    { href: '#about', label: 'About' },
    { href: '#resources', label: 'Resources' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-72 h-full border-l border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface p-6 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between mb-6">
          <h2
            id="mobile-drawer-title"
            className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface"
          >
            VLSI HUB
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <nav className="flex flex-col gap-2 mb-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="px-4 py-2.5 rounded font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenLogin();
          }}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container dark:hover:bg-dark-secondary transition-colors"
        >
          {userEmail ? (
            <>
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              <span className="truncate">{userEmail.split('@')[0]}</span>
            </>
          ) : (
            <>
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Login</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
