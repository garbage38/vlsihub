import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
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
              id="contact-modal-title"
              className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              Contact VLSI HUB
            </h2>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Questions on RTL tracks, curriculum feedback, or academic partnerships.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        {submitted ? (
          <div className="flex flex-col gap-4 py-4">
            <div className="flex items-start gap-3 p-4 rounded border border-light-secondary/40 dark:border-dark-secondary/40 bg-light-surface-container-low dark:bg-dark-surface-container-low">
              <CheckCircle2
                className="w-5 h-5 text-light-secondary dark:text-dark-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="font-body text-[14px] text-light-on-surface dark:text-dark-on-surface">
                Inquiry received. Thank you for reaching out to VLSI HUB.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="self-end px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="font-label text-[14px] font-semibold"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="w-full rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low px-3 py-2 text-[15px] focus:border-light-primary dark:focus:border-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="font-label text-[14px] font-semibold"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="engineer@vlsihub.dev"
                className="w-full rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low px-3 py-2 text-[15px] focus:border-light-primary dark:focus:border-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="font-label text-[14px] font-semibold"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a syllabus question or lab suggestion..."
                className="w-full rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low px-3 py-2 text-[15px] focus:border-light-primary dark:focus:border-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
              />
            </div>

            <footer className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-[14px] font-semibold hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container dark:hover:bg-dark-secondary transition-colors"
              >
                Send Message
              </button>
            </footer>
          </form>
        )}
      </div>
    </div>
  );
}
