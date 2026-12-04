import { useEffect, useState } from 'react';
import { LogOut, X } from 'lucide-react';
import { SUBJECT_TRACKS } from '../data/subjects';

interface LoginModalProps {
  isOpen: boolean;
  userEmail: string | null;
  completedModuleIds: string[];
  onSignIn: (email: string) => void;
  onSignOut: () => void;
  onClose: () => void;
}

export function LoginModal({
  isOpen,
  userEmail,
  completedModuleIds,
  onSignIn,
  onSignOut,
  onClose,
}: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalModules = SUBJECT_TRACKS.reduce(
    (sum, t) => sum + t.modules.length,
    0,
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    onSignIn(trimmed);
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h2
              id="login-modal-title"
              className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              {userEmail ? 'VLSI HUB Profile' : 'Sign in to VLSI HUB'}
            </h2>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {userEmail
                ? `Signed in as ${userEmail}`
                : 'Track your RTL labs, STA exercises, and syllabus progress.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        {userEmail ? (
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
              <div className="flex items-center justify-between mb-2">
                <span className="font-label text-[13px] font-semibold">
                  Curriculum Progress
                </span>
                <span className="font-mono text-[13px] font-semibold text-light-primary dark:text-dark-secondary tabular-nums">
                  {completedModuleIds.length} / {totalModules} Modules
                </span>
              </div>
              <div className="w-full h-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                <div
                  className="h-full bg-light-primary dark:bg-dark-secondary transition-all duration-300"
                  style={{
                    width: `${Math.round((completedModuleIds.length / totalModules) * 100)}%`,
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  onSignOut();
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-[14px] font-semibold hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container dark:hover:bg-dark-secondary transition-colors"
              >
                Continue Learning
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-email"
                className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="engineer@vlsihub.dev"
                className="w-full rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface px-3 py-2 text-[15px] focus:border-light-primary dark:focus:border-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-password"
                className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface px-3 py-2 text-[15px] focus:border-light-primary dark:focus:border-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
              />
            </div>

            {error && (
              <p className="font-body text-[13px] text-light-error dark:text-dark-error">
                {error}
              </p>
            )}

            <footer className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-[14px] font-semibold hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container dark:hover:bg-dark-secondary transition-colors"
              >
                Sign In
              </button>
            </footer>
          </form>
        )}
      </div>
    </div>
  );
}
