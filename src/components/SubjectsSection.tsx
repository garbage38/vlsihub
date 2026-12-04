import {
  Activity,
  ArrowRight,
  Binary,
  Check,
  Code2,
  Cpu,
  Layers,
  TerminalSquare,
} from 'lucide-react';
import { SUBJECT_TRACKS, type SubjectKey } from '../data/subjects';

interface SubjectsSectionProps {
  completedModuleIds: string[];
  onExploreSubject: (key: SubjectKey) => void;
}

const SUBJECT_ICONS: Record<SubjectKey, typeof Binary> = {
  dld: Binary,
  vlsi: Layers,
  verilog: Code2,
  sta: Activity,
  tcl: TerminalSquare,
  arch: Cpu,
};

export function SubjectsSection({
  completedModuleIds,
  onExploreSubject,
}: SubjectsSectionProps) {
  return (
    <section
      id="subjects"
      className="py-section bg-light-surface dark:bg-dark-surface transition-colors duration-250"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] md:tracking-[-0.5px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
              Explore VLSI Subjects
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
              Master the six foundational pillars of modern silicon engineering—from Boolean gates to timing signoff and RISC-V architecture.
            </p>
          </div>
          <span className="font-label text-[12px] leading-[16px] tracking-wider font-semibold text-light-secondary dark:text-dark-secondary uppercase self-start md:self-auto whitespace-nowrap">
            6 Core Curriculum Tracks
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SUBJECT_TRACKS.map((subject) => {
            const Icon = SUBJECT_ICONS[subject.key];
            const completedInTrack = subject.modules.filter((m) =>
              completedModuleIds.includes(m.id),
            ).length;

            return (
              <article
                key={subject.key}
                className="flex flex-col justify-between h-full gap-gutter-lg p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container transition-all duration-150 hover:-translate-y-1 hover:border-light-primary dark:hover:border-dark-secondary"
              >
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-start justify-between gap-gutter-md">
                    <div className="w-11 h-11 rounded flex items-center justify-center bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-primary dark:text-dark-secondary shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2 font-label text-[12px] leading-[16px] tracking-wide font-semibold text-light-secondary dark:text-dark-secondary tabular-nums">
                      <span>{subject.trackLabel}</span>
                      {completedInTrack > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>
                            {completedInTrack}/{subject.modules.length} done
                          </span>
                        </>
                      )}
                    </div>
                  </header>

                  <div>
                    <h3 className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1">
                      {subject.title}
                    </h3>
                    <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {subject.cardSummary}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-1.5 text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {subject.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <Check
                          className="w-3.5 h-3.5 text-light-secondary dark:text-dark-secondary shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="pt-gutter-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                  <button
                    type="button"
                    onClick={() => onExploreSubject(subject.key)}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary font-label text-[14px] font-semibold transition-colors duration-150 hover:bg-light-primary hover:text-light-on-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue whitespace-nowrap"
                  >
                    <span>Explore More</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
