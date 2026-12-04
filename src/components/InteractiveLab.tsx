import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Play,
  RotateCcw,
  StepForward,
  Terminal,
} from 'lucide-react';
import type { SubjectKey } from '../data/subjects';

interface InteractiveLabProps {
  subjectKey: SubjectKey;
}

export function InteractiveLab({ subjectKey }: InteractiveLabProps) {
  switch (subjectKey) {
    case 'dld':
      return <DigitalLogicLab />;
    case 'vlsi':
      return <CmosPpaLab />;
    case 'verilog':
      return <VerilogFsmLab />;
    case 'sta':
      return <StaSlackLab />;
    case 'tcl':
      return <TclConsoleLab />;
    case 'arch':
      return <RiscVPipelineLab />;
  }
}

/* 1. Digital Logic Design: Gate & 4-bit Synchronous Counter Lab */
function DigitalLogicLab() {
  const [inputA, setInputA] = useState<0 | 1>(1);
  const [inputB, setInputB] = useState<0 | 1>(0);
  const [gate, setGate] = useState<'NAND' | 'NOR' | 'XOR' | 'XNOR'>('NAND');
  const [counter, setCounter] = useState(5);

  const gateOutput = useMemo(() => {
    switch (gate) {
      case 'NAND':
        return inputA & inputB ? 0 : 1;
      case 'NOR':
        return inputA | inputB ? 0 : 1;
      case 'XOR':
        return inputA ^ inputB;
      case 'XNOR':
        return inputA ^ inputB ? 0 : 1;
    }
  }, [gate, inputA, inputB]);

  const binaryStr = counter.toString(2).padStart(4, '0');

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Combinational Gate Tester */}
        <div className="p-4 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Combinational Gate Probe
            </h4>
            <span className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary">
              {gate}(A, B)
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['NAND', 'NOR', 'XOR', 'XNOR'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGate(g)}
                className={`px-3 py-1.5 rounded font-mono text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  gate === g
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              type="button"
              onClick={() => setInputA(inputA === 1 ? 0 : 1)}
              className="p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-left hover:border-light-primary transition-colors"
            >
              <span className="block font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Input A (Toggle)
              </span>
              <span className="font-mono text-[18px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {inputA}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setInputB(inputB === 1 ? 0 : 1)}
              className="p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-left hover:border-light-primary transition-colors"
            >
              <span className="block font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Input B (Toggle)
              </span>
              <span className="font-mono text-[18px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {inputB}
              </span>
            </button>

            <div className="p-3 rounded bg-dark-surface-container-lowest text-dark-on-surface flex flex-col justify-center">
              <span className="block font-label text-[11px] text-dark-on-surface-variant">
                Output Y
              </span>
              <span
                className={`font-mono text-[18px] font-bold tabular-nums ${
                  gateOutput === 1 ? 'text-dark-secondary' : 'text-dark-on-surface-variant'
                }`}
              >
                {gateOutput} ({gateOutput === 1 ? 'HIGH' : 'LOW'})
              </span>
            </div>
          </div>
        </div>

        {/* 4-bit Synchronous Counter */}
        <div className="p-4 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              4-Bit Synchronous Up-Counter
            </h4>
            <span className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary tabular-nums">
              Dec: {counter}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {binaryStr.split('').map((bit, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded border text-center transition-colors ${
                  bit === '1'
                    ? 'bg-light-primary/10 dark:bg-dark-secondary/15 border-light-primary dark:border-dark-secondary'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              >
                <span className="block font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Q{3 - idx}
                </span>
                <span className="font-mono text-[20px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {bit}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCounter((prev) => (prev + 1) % 16)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-semibold hover:bg-light-primary-container dark:hover:bg-dark-secondary transition-colors whitespace-nowrap"
            >
              <StepForward className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Pulse Clock</span>
            </button>
            <button
              type="button"
              onClick={() => setCounter(0)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-[13px] font-semibold hover:bg-light-surface-container-lowest dark:hover:bg-dark-surface-container transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. Digital VLSI Design: CMOS PPA Calculator */
function CmosPpaLab() {
  const [vdd, setVdd] = useState(0.85);
  const [freqGhz, setFreqGhz] = useState(2.4);
  const [capFf, setCapFf] = useState(45);
  const [alpha, setAlpha] = useState(0.2);

  // Dynamic power in uW: alpha * C_L(fF->1e-15) * V^2 * f(GHz->1e9) = alpha * capFf * vdd^2 * freqGhz (in uW)
  const pDynUw = alpha * capFf * vdd * vdd * freqGhz;
  // Simplified Alpha-power delay model relative to nominal 0.85V (Vth = 0.25V)
  const vth = 0.25;
  const delayPs = (38 * vdd) / Math.pow(Math.max(vdd - vth, 0.12), 1.3);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <div className="flex justify-between font-label text-[13px]">
            <span>Supply Voltage (V_DD)</span>
            <span className="font-mono font-semibold text-light-primary dark:text-dark-secondary tabular-nums">
              {vdd.toFixed(2)} V
            </span>
          </div>
          <input
            type="range"
            min="0.50"
            max="1.20"
            step="0.05"
            value={vdd}
            onChange={(e) => setVdd(Number(e.target.value))}
            className="accent-electric-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5 p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <div className="flex justify-between font-label text-[13px]">
            <span>Clock Frequency (f_clk)</span>
            <span className="font-mono font-semibold text-light-primary dark:text-dark-secondary tabular-nums">
              {freqGhz.toFixed(1)} GHz
            </span>
          </div>
          <input
            type="range"
            min="0.5"
            max="5.0"
            step="0.1"
            value={freqGhz}
            onChange={(e) => setFreqGhz(Number(e.target.value))}
            className="accent-electric-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5 p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <div className="flex justify-between font-label text-[13px]">
            <span>Load Capacitance (C_L)</span>
            <span className="font-mono font-semibold text-light-primary dark:text-dark-secondary tabular-nums">
              {capFf} fF
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="120"
            step="5"
            value={capFf}
            onChange={(e) => setCapFf(Number(e.target.value))}
            className="accent-electric-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5 p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <div className="flex justify-between font-label text-[13px]">
            <span>Switching Activity (α)</span>
            <span className="font-mono font-semibold text-light-primary dark:text-dark-secondary tabular-nums">
              {alpha.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min="0.05"
            max="0.50"
            step="0.05"
            value={alpha}
            onChange={(e) => setAlpha(Number(e.target.value))}
            className="accent-electric-blue"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded bg-dark-surface-container-lowest text-dark-on-surface">
        <div>
          <span className="block font-label text-[11px] text-dark-on-surface-variant uppercase">
            Dynamic Switching Power
          </span>
          <span className="font-mono text-[20px] font-bold text-dark-secondary tabular-nums">
            {pDynUw.toFixed(1)} µW
          </span>
        </div>
        <div>
          <span className="block font-label text-[11px] text-dark-on-surface-variant uppercase">
            Inverter Gate Delay (t_pd)
          </span>
          <span className="font-mono text-[20px] font-bold text-dark-on-surface tabular-nums">
            {delayPs.toFixed(1)} ps
          </span>
        </div>
        <div>
          <span className="block font-label text-[11px] text-dark-on-surface-variant uppercase">
            Switching Energy / Op
          </span>
          <span className="font-mono text-[20px] font-bold text-dark-primary tabular-nums">
            {(alpha * capFf * vdd * vdd).toFixed(1)} fJ
          </span>
        </div>
      </div>
    </div>
  );
}

/* 3. Verilog HDL: Moore Sequence Detector ('101') Simulator */
function VerilogFsmLab() {
  const [bitStream, setBitStream] = useState<(0 | 1)[]>([1, 0, 1, 1, 0, 1, 0, 0]);
  const [cycle, setCycle] = useState(0);

  const trace = useMemo(() => {
    type StateName = 'S0' | 'S1' | 'S2' | 'S3';
    let state: StateName = 'S0';
    return bitStream.map((din) => {
      const current = state;
      let next: StateName = 'S0';
      if (state === 'S0') next = din === 1 ? 'S1' : 'S0';
      else if (state === 'S1') next = din === 0 ? 'S2' : 'S1';
      else if (state === 'S2') next = din === 1 ? 'S3' : 'S0';
      else if (state === 'S3') next = din === 0 ? 'S2' : 'S1';
      state = next;
      return { din, prevState: current, nextState: next, detected: next === 'S3' ? 1 : 0 };
    });
  }, [bitStream]);

  const currentStep = trace[cycle] ?? trace[0];

  const toggleBit = (idx: number) => {
    setBitStream((prev) => prev.map((b, i) => (i === idx ? (b === 1 ? 0 : 1) : b)));
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Moore FSM Sequence Detector (`101`)
          </h4>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Click any input bit below to alter stimulus, then step through clock cycles.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCycle((c) => (c + 1) % bitStream.length)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-semibold whitespace-nowrap"
          >
            <StepForward className="w-4 h-4" aria-hidden="true" />
            <span>Step Cycle ({cycle + 1}/{bitStream.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setCycle(0)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-[13px] font-semibold whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-8 gap-1.5">
        {bitStream.map((bit, idx) => {
          const item = trace[idx];
          const active = idx === cycle;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                toggleBit(idx);
                setCycle(idx);
              }}
              className={`p-2 rounded border text-center transition-colors ${
                active
                  ? 'border-light-primary dark:border-dark-secondary bg-light-primary/10 dark:bg-dark-secondary/15'
                  : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low'
              }`}
            >
              <span className="block font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                T{idx}
              </span>
              <span className="block font-mono text-[16px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {bit}
              </span>
              <span className="block font-mono text-[10px] text-light-secondary dark:text-dark-secondary">
                {item.nextState}
              </span>
            </button>
          );
        })}
      </div>

      <div className="p-4 rounded bg-dark-surface-container-lowest text-dark-on-surface flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6 font-mono text-[13px] tabular-nums">
          <span>
            Cycle: <strong className="text-dark-secondary">T{cycle}</strong>
          </span>
          <span>
            din: <strong className="text-dark-on-surface">{currentStep.din}</strong>
          </span>
          <span>
            Transition: <strong>{currentStep.prevState} → {currentStep.nextState}</strong>
          </span>
        </div>
        <div className="inline-flex items-center gap-2 font-mono text-[13px] font-semibold">
          {currentStep.detected === 1 ? (
            <span className="inline-flex items-center gap-1.5 text-dark-secondary">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>MATCH_101 = 1 (Sequence Detected)</span>
            </span>
          ) : (
            <span className="text-dark-on-surface-variant">MATCH_101 = 0</span>
          )}
        </div>
      </div>
    </div>
  );
}

/* 4. Static Timing Analysis: Setup & Hold Slack Calculator */
function StaSlackLab() {
  const [tClk, setTClk] = useState(2.5); // ns
  const [tComb, setTComb] = useState(1.85); // ns
  const [tSkew, setTSkew] = useState(0.15); // ns (T_capture - T_launch)
  const [tSetup] = useState(0.18); // ns
  const [tHold] = useState(0.12); // ns
  const tCq = 0.22; // ns

  const setupRequired = tClk + tSkew - tSetup;
  const setupArrival = tCq + tComb;
  const setupSlack = setupRequired - setupArrival;

  const holdArrivalMin = tCq + tComb * 0.45;
  const holdRequired = tHold + tSkew;
  const holdSlack = holdArrivalMin - holdRequired;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="flex flex-col gap-1.5 p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <div className="flex justify-between font-label text-[12px]">
            <span>Clock Period (T_clk)</span>
            <span className="font-mono font-semibold text-light-primary dark:text-dark-secondary tabular-nums">
              {tClk.toFixed(2)} ns
            </span>
          </div>
          <input
            type="range"
            min="1.20"
            max="4.00"
            step="0.05"
            value={tClk}
            onChange={(e) => setTClk(Number(e.target.value))}
            className="accent-electric-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5 p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <div className="flex justify-between font-label text-[12px]">
            <span>Comb Logic (T_comb)</span>
            <span className="font-mono font-semibold text-light-primary dark:text-dark-secondary tabular-nums">
              {tComb.toFixed(2)} ns
            </span>
          </div>
          <input
            type="range"
            min="0.10"
            max="3.20"
            step="0.05"
            value={tComb}
            onChange={(e) => setTComb(Number(e.target.value))}
            className="accent-electric-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5 p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <div className="flex justify-between font-label text-[12px]">
            <span>Clock Skew (T_skew)</span>
            <span className="font-mono font-semibold text-light-primary dark:text-dark-secondary tabular-nums">
              {tSkew >= 0 ? `+${tSkew.toFixed(2)}` : tSkew.toFixed(2)} ns
            </span>
          </div>
          <input
            type="range"
            min="-0.40"
            max="0.80"
            step="0.05"
            value={tSkew}
            onChange={(e) => setTSkew(Number(e.target.value))}
            className="accent-electric-blue"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-4 rounded bg-dark-surface-container-lowest text-dark-on-surface flex items-center justify-between gap-3">
          <div>
            <span className="block font-label text-[11px] text-dark-on-surface-variant uppercase">
              Setup Slack (Max Path)
            </span>
            <span className="font-mono text-[22px] font-bold tabular-nums">
              {setupSlack >= 0 ? `+${setupSlack.toFixed(3)}` : setupSlack.toFixed(3)} ns
            </span>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold ${
              setupSlack >= 0 ? 'text-dark-secondary' : 'text-dark-error'
            }`}
          >
            {setupSlack >= 0 ? (
              <>
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>MET</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                <span>VIOLATED</span>
              </>
            )}
          </span>
        </div>

        <div className="p-4 rounded bg-dark-surface-container-lowest text-dark-on-surface flex items-center justify-between gap-3">
          <div>
            <span className="block font-label text-[11px] text-dark-on-surface-variant uppercase">
              Hold Slack (Min Path)
            </span>
            <span className="font-mono text-[22px] font-bold tabular-nums">
              {holdSlack >= 0 ? `+${holdSlack.toFixed(3)}` : holdSlack.toFixed(3)} ns
            </span>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold ${
              holdSlack >= 0 ? 'text-dark-secondary' : 'text-dark-error'
            }`}
          >
            {holdSlack >= 0 ? (
              <>
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>MET</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                <span>VIOLATED</span>
              </>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}

/* 5. TCL Scripting: EDA Command Shell */
const TCL_COMMANDS: Record<string, string> = {
  'get_timing_paths -max_paths 3': `Path 1: u_alu/reg_a_q -> u_alu/res_reg/D   Slack: +0.184 ns (MET)
Path 2: u_ifu/pc_reg/Q -> u_ifu/npc_reg/D   Slack: -0.042 ns (VIOLATED)
Path 3: u_lsu/addr_q   -> u_lsu/hit_reg/D   Slack: +0.310 ns (MET)`,
  'report_power -hierarchy': `Hierarchy           Internal(mW)  Switching(mW)  Leakage(mW)  Total(mW)
-----------------------------------------------------------------------
riscv_top             14.20         18.65         2.14        34.99
  u_core_alu           6.10          8.40         0.85        15.35
  u_icache_sram        5.40          7.15         0.92        13.47`,
  'llength [all_registers]': `4096 sequential flip-flop instances matched in current netlist.`,
  'help': `Supported EDA commands:
  get_timing_paths -max_paths 3
  report_power -hierarchy
  llength [all_registers]`,
};

function TclConsoleLab() {
  const [cmdInput, setCmdInput] = useState('get_timing_paths -max_paths 3');
  const [output, setOutput] = useState(TCL_COMMANDS['get_timing_paths -max_paths 3']);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    setCmdInput(trimmed);
    if (TCL_COMMANDS[trimmed]) {
      setOutput(TCL_COMMANDS[trimmed]);
    } else {
      setOutput(
        `eda_shell> ${trimmed}\nUnknown command in sandbox. Try 'help' or click a preset command above.`,
      );
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {Object.keys(TCL_COMMANDS).map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className={`px-2.5 py-1.5 rounded font-mono text-[11px] border transition-colors ${
              cmdInput === cmd
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-transparent'
                : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface hover:border-light-primary'
            }`}
          >
            {cmd}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(cmdInput);
        }}
        className="flex gap-2"
      >
        <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low">
          <Terminal className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0" aria-hidden="true" />
          <input
            type="text"
            value={cmdInput}
            onChange={(e) => setCmdInput(e.target.value)}
            aria-label="TCL command input"
            className="w-full bg-transparent font-mono text-[13px] text-light-on-surface dark:text-dark-on-surface focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-semibold whitespace-nowrap"
        >
          <Play className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Run</span>
        </button>
      </form>

      <pre className="p-4 rounded bg-dark-surface-container-lowest text-dark-secondary font-mono text-[12px] leading-[18px] overflow-x-auto tabular-nums">
        {output}
      </pre>
    </div>
  );
}

/* 6. Computer Architecture: RISC-V 5-Stage Pipeline Visualizer */
function RiscVPipelineLab() {
  const [forwardingEnabled, setForwardingEnabled] = useState(true);

  const instructions = [
    'add x5, x6, x7',
    'sub x8, x5, x2   (RAW on x5)',
    'lw  x9, 0(x8)    (RAW on x8)',
    'and x10, x9, x4  (Load-Use)',
  ];

  // Build stages for cycles 1..9
  const totalCycles = forwardingEnabled ? 8 : 10;
  const rows = useMemo(() => {
    if (forwardingEnabled) {
      return [
        ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''],
        ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
        ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''],
        ['', '', '', 'IF', 'ID', 'STALL', 'EX', 'MEM'],
      ];
    }
    return [
      ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''],
      ['', 'IF', 'STALL', 'STALL', 'ID', 'EX', 'MEM', 'WB', '', ''],
      ['', '', '', '', 'IF', 'STALL', 'STALL', 'ID', 'EX', 'MEM'],
      ['', '', '', '', '', '', '', 'IF', 'STALL', 'STALL'],
    ];
  }, [forwardingEnabled]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            RV32I 5-Stage Pipeline &amp; RAW Hazard Forwarding
          </h4>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Toggle EX/MEM forwarding to observe how pipeline stall bubbles shrink.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setForwardingEnabled((v) => !v)}
          className={`px-3 py-1.5 rounded font-label text-[12px] font-semibold border transition-colors whitespace-nowrap ${
            forwardingEnabled
              ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-transparent'
              : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface'
          }`}
        >
          Data Forwarding: {forwardingEnabled ? 'ON (1 Load-Use Stall)' : 'OFF (6 Stall Cycles)'}
        </button>
      </div>

      <div className="overflow-x-auto rounded border border-light-outline-variant dark:border-dark-outline-variant bg-dark-surface-container-lowest p-3">
        <table className="w-full text-left border-collapse font-mono text-[11px] tabular-nums">
          <thead>
            <tr className="text-dark-on-surface-variant border-b border-dark-outline-variant">
              <th className="py-1.5 pr-3 font-medium">Instruction</th>
              {Array.from({ length: totalCycles }, (_, i) => (
                <th key={i} className="py-1.5 px-1.5 text-center font-medium">
                  C{i + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {instructions.map((inst, rowIdx) => (
              <tr key={inst} className="border-b border-dark-outline-variant/40 last:border-b-0">
                <td className="py-2 pr-3 text-dark-on-surface whitespace-nowrap">{inst}</td>
                {rows[rowIdx].map((stage, colIdx) => (
                  <td key={colIdx} className="py-1.5 px-1 text-center">
                    {stage ? (
                      <span
                        className={`inline-block min-w-[38px] px-1.5 py-0.5 rounded font-semibold ${
                          stage === 'STALL'
                            ? 'bg-dark-error/20 text-dark-error'
                            : 'bg-dark-surface-container-high text-dark-secondary'
                        }`}
                      >
                        {stage}
                      </span>
                    ) : (
                      <span className="text-dark-on-surface-variant/30">·</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
