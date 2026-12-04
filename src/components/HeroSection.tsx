import { useState } from 'react';
import { ArrowDownRight, CircuitBoard, Cpu, Terminal, Zap } from 'lucide-react';

interface HeroSectionProps {
  onGetStarted: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative circuit-grid border-b border-light-outline-variant dark:border-dark-outline-variant overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Hero Copy */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-2 self-start text-light-secondary dark:text-dark-secondary">
            <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="font-label text-[12px] leading-[16px] tracking-wider font-semibold uppercase">
              Semiconductor Engineering Portal
            </span>
          </div>

          <h1 className="font-display text-[32px] leading-[40px] md:text-[52px] md:leading-[60px] tracking-[-0.5px] md:tracking-[-1px] font-extrabold text-light-on-surface dark:text-dark-on-surface text-balance">
            Explore the World of VLSI Design
          </h1>

          <p className="font-body text-[18px] leading-[28px] text-light-on-surface dark:text-dark-on-surface max-w-prose text-pretty">
            Learn digital electronics, RTL design, verification, timing analysis, and semiconductor technologies in one place.
          </p>

          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            Very Large Scale Integration (VLSI) sits at the heart of every modern processor, AI accelerator, and low-power SoC—turning billions of nanoscale transistors into reliable, high-speed silicon.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#subjects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold transition-colors duration-150 hover:bg-light-primary-container dark:hover:bg-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue whitespace-nowrap shrink-0"
            >
              <span>Explore Subjects</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-[14px] font-semibold transition-colors duration-150 hover:border-light-primary dark:hover:border-dark-secondary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue whitespace-nowrap shrink-0"
            >
              <span>Get Started</span>
              <Terminal className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Hero Semiconductor Silicon Die Card */}
        <div className="lg:col-span-5">
          <div className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-dark-surface-container-lowest p-gutter-md">
            <div className="flex items-center justify-between pb-gutter-sm mb-gutter-sm border-b border-dark-outline-variant">
              <div className="flex items-center gap-2">
                <CircuitBoard className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
                <span className="font-mono text-[12px] leading-[16px] tracking-wide font-medium text-dark-on-surface">
                  Die Layout · RISC-V SoC
                </span>
              </div>
              <span className="font-mono text-[12px] leading-[16px] font-medium text-dark-secondary tabular-nums">
                5nm CMOS
              </span>
            </div>

            <div className="overflow-hidden rounded bg-dark-surface-container relative">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/hero_chip_layout_1796394352955.jpg"
                  alt="Isometric 3D semiconductor silicon die and microprocessor chip layout with electric blue and cyan circuit traces"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-72 sm:h-80 object-cover transition-transform duration-300 hover:scale-105"
                />
              ) : (
                <div className="w-full h-72 sm:h-80 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-dark-surface-container-lowest via-dark-surface-container to-dark-surface-container-high p-6 text-center">
                  <Cpu className="w-12 h-12 text-dark-secondary" aria-hidden="true" />
                  <span className="font-title text-[16px] font-semibold text-dark-on-surface">
                    5nm RISC-V SoC Floorplan
                  </span>
                  <span className="font-mono text-[12px] text-dark-on-surface-variant">
                    L1/L2 Cache · ALU · Clock Tree · I/O Ring
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-md">
              <div className="p-2.5 rounded bg-dark-surface-container">
                <p className="font-label text-[11px] leading-[16px] tracking-wider font-medium text-dark-on-surface-variant uppercase">
                  Flow
                </p>
                <p className="font-body text-[13px] leading-[20px] text-dark-on-surface">
                  RTL to GDSII
                </p>
              </div>
              <div className="p-2.5 rounded bg-dark-surface-container">
                <p className="font-label text-[11px] leading-[16px] tracking-wider font-medium text-dark-on-surface-variant uppercase">
                  Modules
                </p>
                <p className="font-body text-[13px] leading-[20px] text-dark-on-surface tabular-nums">
                  6 Core Tracks
                </p>
              </div>
              <div className="p-2.5 rounded bg-dark-surface-container">
                <p className="font-label text-[11px] leading-[16px] tracking-wider font-medium text-dark-on-surface-variant uppercase">
                  Focus
                </p>
                <p className="font-body text-[13px] leading-[20px] text-dark-secondary">
                  PPA &amp; Timing
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
