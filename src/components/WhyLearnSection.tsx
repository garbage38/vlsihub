import { Award, Briefcase, Cpu, Workflow } from 'lucide-react';

const PILLARS = [
  {
    title: 'Industry-Oriented Learning',
    description:
      'Curriculum mapped directly to ASIC, SoC, and FPGA engineering roles across leading semiconductor teams.',
    icon: Briefcase,
  },
  {
    title: 'Practical RTL Design Experience',
    description:
      'Hands-on Verilog modeling, FSM architecture, and self-checking testbenches for synthesis-ready hardware.',
    icon: Workflow,
  },
  {
    title: 'Semiconductor and Chip Design Fundamentals',
    description:
      'Deep clarity on CMOS physics, parasitic delay, power-performance-area trade-offs, and timing closure.',
    icon: Cpu,
  },
  {
    title: 'Career Preparation for VLSI Engineers',
    description:
      'Build interview-ready mastery in STA corner cases, digital design puzzles, and EDA automation scripts.',
    icon: Award,
  },
];

export function WhyLearnSection() {
  return (
    <section
      id="about"
      className="py-section border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low transition-colors duration-250"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="flex flex-col gap-gutter-sm mb-12">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] md:tracking-[-0.5px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
            Why Learn VLSI?
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
            Bridge academic theory and real-world semiconductor engineering with structured, silicon-first training.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="flex flex-col gap-gutter-md p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded flex items-center justify-center bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-primary dark:text-dark-secondary shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {pillar.title}
                </h3>
                <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
