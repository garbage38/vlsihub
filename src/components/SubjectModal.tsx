import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  FlaskConical,
  HelpCircle,
  X,
} from 'lucide-react';
import { SUBJECT_TRACKS, type SubjectKey } from '../data/subjects';
import { InteractiveLab } from './InteractiveLab';

export type SubjectModalTab = 'syllabus' | 'lab' | 'quiz';

interface SubjectModalProps {
  subjectKey: SubjectKey | null;
  initialTab?: SubjectModalTab;
  completedModuleIds: string[];
  onToggleModuleComplete: (moduleId: string) => void;
  onClose: () => void;
}

export function SubjectModal({
  subjectKey,
  initialTab = 'syllabus',
  completedModuleIds,
  onToggleModuleComplete,
  onClose,
}: SubjectModalProps) {
  const [activeTab, setActiveTab] = useState<SubjectModalTab>(initialTab);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setActiveTab(initialTab);
    setSelectedAnswers({});
  }, [subjectKey, initialTab]);

  useEffect(() => {
    if (!subjectKey) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [subjectKey, onClose]);

  if (!subjectKey) return null;

  const subject = SUBJECT_TRACKS.find((s) => s.key === subjectKey);
  if (!subject) return null;

  const completedInTrack = subject.modules.filter((m) =>
    completedModuleIds.includes(m.id),
  ).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="subject-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <header className="flex items-start justify-between gap-4 p-6 pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <div className="flex items-center gap-2 font-label text-[12px] font-semibold tracking-wider uppercase text-light-secondary dark:text-dark-secondary">
              <span>{subject.headerTag}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {completedInTrack}/{subject.modules.length} Modules Completed
              </span>
            </div>
            <h2
              id="subject-modal-title"
              className="font-title text-[22px] leading-[30px] font-semibold text-light-on-surface dark:text-dark-on-surface mt-1"
            >
              {subject.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close syllabus modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Tabs */}
        <div className="px-6 pt-3 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low/60 dark:bg-dark-surface-container-low flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('syllabus')}
            className={`inline-flex items-center gap-2 px-3 py-2 text-[13px] font-label font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'syllabus'
                ? 'border-light-primary dark:border-dark-secondary text-light-primary dark:text-dark-secondary'
                : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Syllabus &amp; Reference</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('lab')}
            className={`inline-flex items-center gap-2 px-3 py-2 text-[13px] font-label font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'lab'
                ? 'border-light-primary dark:border-dark-secondary text-light-primary dark:text-dark-secondary'
                : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            <FlaskConical className="w-4 h-4" aria-hidden="true" />
            <span>Interactive Lab</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={`inline-flex items-center gap-2 px-3 py-2 text-[13px] font-label font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'quiz'
                ? 'border-light-primary dark:border-dark-secondary text-light-primary dark:text-dark-secondary'
                : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            <span>Practice Questions ({subject.quiz.length})</span>
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'syllabus' && (
            <div className="flex flex-col gap-5">
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {subject.modalDescription}
              </p>

              <pre className="p-4 rounded bg-dark-surface-container-lowest text-dark-secondary font-mono text-[12px] leading-[18px] overflow-x-auto">
                {subject.codeSnippet}
              </pre>

              <div className="flex flex-col gap-3">
                <h3 className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Core Curriculum Modules (Click to Mark Completed)
                </h3>
                {subject.modules.map((mod, index) => {
                  const isDone = completedModuleIds.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => onToggleModuleComplete(mod.id)}
                      className={`w-full text-left p-4 rounded border transition-colors flex items-start gap-3 ${
                        isDone
                          ? 'border-light-primary/50 dark:border-dark-secondary/50 bg-light-surface-container-low dark:bg-dark-surface-container-high'
                          : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low hover:border-light-primary dark:hover:border-dark-secondary'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2
                          className="w-5 h-5 text-light-primary dark:text-dark-secondary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle
                          className="w-5 h-5 text-light-outline dark:text-dark-outline shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                            0{index + 1}. {mod.title}
                          </span>
                          <span className="font-label text-[11px] font-semibold text-light-secondary dark:text-dark-secondary whitespace-nowrap">
                            {isDone ? 'Completed' : 'Mark Done'}
                          </span>
                        </div>
                        <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                          {mod.summary}
                        </p>
                        <p className="font-mono text-[12px] text-light-primary dark:text-dark-secondary mt-2">
                          {mod.keyFormulaOrNote}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'lab' && <InteractiveLab subjectKey={subject.key} />}

          {activeTab === 'quiz' && (
            <div className="flex flex-col gap-5">
              {subject.quiz.map((q, qIdx) => {
                const chosen = selectedAnswers[q.id];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="p-4 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col gap-3"
                  >
                    <p className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      Q{qIdx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = chosen === optIdx;
                        const correctOpt = optIdx === q.correctIndex;
                        let style =
                          'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary';

                        if (isAnswered && correctOpt) {
                          style =
                            'border-light-secondary dark:border-dark-secondary bg-light-secondary/10 dark:bg-dark-secondary/15 text-light-on-surface dark:text-dark-on-surface font-semibold';
                        } else if (isAnswered && selected && !correctOpt) {
                          style =
                            'border-light-error dark:border-dark-error bg-light-error/10 dark:bg-dark-error/15 text-light-error dark:text-dark-error';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() =>
                              setSelectedAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }))
                            }
                            className={`text-left px-3.5 py-2.5 rounded border font-body text-[13px] transition-colors ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant pt-1">
                        <strong
                          className={
                            isCorrect
                              ? 'text-light-secondary dark:text-dark-secondary'
                              : 'text-light-error dark:text-dark-error'
                          }
                        >
                          {isCorrect ? 'Correct:' : 'Review:'}
                        </strong>{' '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="flex items-center justify-between gap-3 px-6 py-4 border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container">
          <span className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            Track Progress: {completedInTrack} of {subject.modules.length} modules
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container dark:hover:bg-dark-secondary transition-colors whitespace-nowrap"
          >
            Close Preview
          </button>
        </footer>
      </div>
    </div>
  );
}
