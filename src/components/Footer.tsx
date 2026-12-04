import { Cpu, GitBranch, Globe, Mail } from 'lucide-react';
import type { SubjectKey } from '../data/subjects';
import type { SubjectModalTab } from './SubjectModal';

interface FooterProps {
  onOpenResource: (key: SubjectKey, tab?: SubjectModalTab) => void;
  onOpenContact: () => void;
}

export function Footer({ onOpenResource, onOpenContact }: FooterProps) {
  return (
    <footer
      id="resources"
      className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest transition-colors duration-250"
    >
      <div id="contact" className="max-w-7xl mx-auto px-page-margin py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-10 border-b border-light-outline-variant dark:border-dark-outline-variant">
          {/* Brand Column */}
          <div className="flex flex-col gap-gutter-md">
            <a
              href="#home"
              className="inline-flex items-center gap-2 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded"
            >
              <span className="w-8 h-8 rounded bg-light-primary dark:bg-dark-primary-container text-light-on-primary dark:text-dark-on-primary-container inline-flex items-center justify-center">
                <Cpu className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                VLSI HUB
              </span>
            </a>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
              Empowering learners to explore digital design, semiconductor technologies, and the future of chip design.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-2">
            <h3 className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1">
              Quick Links
            </h3>
            <a
              href="#home"
              className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 self-start"
            >
              Home
            </a>
            <a
              href="#subjects"
              className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 self-start"
            >
              Subjects
            </a>
            <a
              href="#about"
              className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 self-start"
            >
              About
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 self-start text-left"
            >
              Contact
            </button>
          </div>

          {/* Learning Resources */}
          <div className="flex flex-col gap-2">
            <h3 className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1">
              Learning Resources
            </h3>
            <button
              type="button"
              onClick={() => onOpenResource('dld', 'syllabus')}
              className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 self-start text-left"
            >
              Digital Electronics
            </button>
            <button
              type="button"
              onClick={() => onOpenResource('verilog', 'lab')}
              className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 self-start text-left"
            >
              Verilog Tutorials
            </button>
            <button
              type="button"
              onClick={() => onOpenResource('vlsi', 'syllabus')}
              className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 self-start text-left"
            >
              VLSI Notes
            </button>
            <button
              type="button"
              onClick={() => onOpenResource('sta', 'quiz')}
              className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 self-start text-left"
            >
              Practice Questions
            </button>
          </div>

          {/* Connect */}
          <div className="flex flex-col gap-2">
            <h3 className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1">
              Connect
            </h3>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 self-start"
            >
              <GitBranch className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 self-start"
            >
              <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-secondary transition-colors duration-150 self-start text-left"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Email &amp; Inquiries</span>
            </button>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            © 2026 Nirmal Mandal. All Rights Reserved.
          </p>
          <span className="font-label text-[12px] leading-[16px] tracking-wide font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Explore · Learn · Design · Innovate
          </span>
        </div>
      </div>
    </footer>
  );
}
