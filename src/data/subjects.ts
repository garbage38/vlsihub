export type SubjectKey = 'dld' | 'vlsi' | 'verilog' | 'sta' | 'tcl' | 'arch';

export interface TopicModule {
  id: string;
  title: string;
  summary: string;
  keyFormulaOrNote: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SubjectTrack {
  key: SubjectKey;
  trackLabel: string;
  headerTag: string;
  title: string;
  cardSummary: string;
  modalDescription: string;
  codeSnippet: string;
  codeLanguage: string;
  bullets: string[];
  modules: TopicModule[];
  quiz: QuizQuestion[];
}

export const SUBJECT_TRACKS: SubjectTrack[] = [
  {
    key: 'dld',
    trackLabel: 'Track 01',
    headerTag: 'Track 01 · Digital Logic Design',
    title: 'Digital Logic Design',
    cardSummary:
      'Build rock-solid intuition for hardware logic, state elements, and synchronous design.',
    modalDescription:
      'Covers Boolean minimization, Karnaugh maps, multiplexers, decoders, latches, edge-triggered flip-flops, and synchronous counters.',
    codeLanguage: 'Verilog',
    codeSnippet: `// 4-bit Synchronous Up-Counter
always @(posedge clk or negedge rst_n)
  if (!rst_n) count <= 4'b0000;
  else        count <= count + 1'b1;`,
    bullets: [
      'Boolean algebra',
      'Logic gates',
      'Combinational circuits',
      'Sequential circuits',
      'Flip-flops and counters',
    ],
    modules: [
      {
        id: 'dld-1',
        title: 'Boolean Algebra & Minimization',
        summary:
          "Apply De Morgan's theorems, SOP/POS canonical forms, and 4-variable Karnaugh maps to eliminate redundant logic gates.",
        keyFormulaOrNote: 'A + A·B = A   |   !(A · B) = !A + !B',
      },
      {
        id: 'dld-2',
        title: 'Universal Logic Gates',
        summary:
          'Synthesize any Boolean function using only NAND or NOR gates for optimal CMOS standard-cell mapping.',
        keyFormulaOrNote: '2-input MUX = S·B + !S·A (4 NAND gates)',
      },
      {
        id: 'dld-3',
        title: 'Combinational Building Blocks',
        summary:
          'Design ripple-carry & carry-lookahead adders, priority encoders, decoders, and glitch-free multiplexers.',
        keyFormulaOrNote: 'Sum = A ^ B ^ Cin   |   Cout = A·B + Cin·(A ^ B)',
      },
      {
        id: 'dld-4',
        title: 'Sequential Circuits & Latches',
        summary:
          'Contrast level-sensitive D-latches against positive edge-triggered D flip-flops and prevent metastability across clock boundaries.',
        keyFormulaOrNote: 'Q_next = D on rising edge of CLK',
      },
      {
        id: 'dld-5',
        title: 'Flip-Flops & Synchronous Counters',
        summary:
          'Construct modulo-N binary counters, Johnson ring counters, and glitch-free synchronous reset state machines.',
        keyFormulaOrNote: 'Max Frequency f_max <= 1 / (T_clk_q + T_comb + T_setup)',
      },
    ],
    quiz: [
      {
        id: 'dld-q1',
        question: 'Which pair of logic gates are each functionally complete (universal) on their own?',
        options: ['AND and OR', 'NAND and NOR', 'XOR and XNOR', 'AND and XOR'],
        correctIndex: 1,
        explanation:
          'Both NAND and NOR can implement NOT, AND, and OR primitives, making each gate functionally complete.',
      },
      {
        id: 'dld-q2',
        question: 'How many D flip-flops are required to build a synchronous Mod-12 counter?',
        options: ['3 flip-flops', '4 flip-flops', '6 flip-flops', '12 flip-flops'],
        correctIndex: 1,
        explanation:
          '2^3 = 8 states (insufficient), whereas 2^4 = 16 states can encode 12 distinct states (0 through 11).',
      },
      {
        id: 'dld-q3',
        question: 'What distinguishes a synchronous reset from an asynchronous reset in a D flip-flop?',
        options: [
          'Synchronous reset only takes effect at the active clock edge',
          'Synchronous reset ignores the clock signal entirely',
          'Asynchronous reset requires extra combinational setup time before clock edge',
          'They have identical timing arc behavior in synthesis',
        ],
        correctIndex: 0,
        explanation:
          'A synchronous reset is sampled with the data path at the active clock edge, whereas an asynchronous reset clears Q immediately regardless of clock.',
      },
    ],
  },
  {
    key: 'vlsi',
    trackLabel: 'Track 02',
    headerTag: 'Track 02 · Digital VLSI Design',
    title: 'Digital VLSI Design',
    cardSummary:
      'Understand transistor physics, CMOS switching behavior, and silicon PPA trade-offs.',
    modalDescription:
      'Explores MOSFET I-V characteristics, CMOS inverter VTC, logical effort, dynamic/static power, and PPA optimization.',
    codeLanguage: 'Equation',
    codeSnippet: `// Dynamic Switching Power
P_dyn = alpha * C_L * (V_DD ^ 2) * f_clk
t_pd  = 0.69 * R_eq * C_L`,
    bullets: [
      'CMOS fundamentals',
      'MOSFET operation',
      'CMOS inverter',
      'Power, performance and area (PPA)',
      'VLSI circuit design',
    ],
    modules: [
      {
        id: 'vlsi-1',
        title: 'CMOS Complementary Topology',
        summary:
          'Pair PMOS pull-up networks with NMOS pull-down networks to achieve rail-to-rail swing and near-zero static DC current.',
        keyFormulaOrNote: 'PUN (PMOS series/parallel) = Dual of PDN (NMOS)',
      },
      {
        id: 'vlsi-2',
        title: 'MOSFET Regions of Operation',
        summary:
          'Analyze cutoff, linear (triode), and saturation regimes plus short-channel velocity saturation and DIBL effects.',
        keyFormulaOrNote: 'I_Dsat = 0.5 * mu_n * C_ox * (W/L) * (V_GS - V_th)^2',
      },
      {
        id: 'vlsi-3',
        title: 'CMOS Inverter VTC & Noise Margins',
        summary:
          'Compute switching threshold V_M, V_IL, V_IH, and size PMOS/NMOS width ratios (~2:1) for symmetric rise and fall delays.',
        keyFormulaOrNote: 'NM_H = V_OH - V_IH   |   NM_L = V_IL - V_OL',
      },
      {
        id: 'vlsi-4',
        title: 'Power, Performance & Area (PPA)',
        summary:
          'Balance dynamic switching power, subthreshold leakage, Elmore RC delay, and standard-cell silicon area.',
        keyFormulaOrNote: 'P_total = alpha·C_L·V_DD^2·f + I_leak·V_DD + P_sc',
      },
      {
        id: 'vlsi-5',
        title: 'Logical Effort & Gate Sizing',
        summary:
          'Optimize multi-stage combinational buffer chains by equalizing stage effort f = g·h across critical paths.',
        keyFormulaOrNote: 'Total Delay D = N * (F)^(1/N) + P',
      },
    ],
    quiz: [
      {
        id: 'vlsi-q1',
        question: 'If supply voltage V_DD is scaled down by 20% (to 0.8x), how does dynamic switching power change (all else constant)?',
        options: ['Drops by 20%', 'Drops by 36% (0.64x)', 'Drops by 50%', 'Remains unchanged'],
        correctIndex: 1,
        explanation:
          'Dynamic power scales quadratically with V_DD: (0.8)^2 = 0.64, which is a 36% reduction in switching power.',
      },
      {
        id: 'vlsi-q2',
        question: 'Why is the PMOS transistor typically sized ~2x wider than the NMOS in a symmetric CMOS inverter?',
        options: [
          'Hole mobility is roughly half to a third of electron mobility in silicon',
          'PMOS gate oxide is twice as thick as NMOS gate oxide',
          'To increase static leakage current intentionally',
          'Because PMOS sits closer to the ground rail',
        ],
        correctIndex: 0,
        explanation:
          'Electron mobility (~2x–2.5x higher than hole mobility) gives NMOS higher drive strength per unit width; widening PMOS equalizes pull-up and pull-down resistance.',
      },
      {
        id: 'vlsi-q3',
        question: 'What is the logical effort (g) of a reference minimum-sized CMOS inverter?',
        options: ['0', '1', '1.33', '2'],
        correctIndex: 1,
        explanation:
          'By definition, a symmetric reference CMOS inverter has a logical effort g = 1.',
      },
    ],
  },
  {
    key: 'verilog',
    trackLabel: 'Track 03',
    headerTag: 'Track 03 · Verilog HDL',
    title: 'Verilog HDL',
    cardSummary:
      'Write synthesizable RTL, model finite state machines, and verify designs with testbenches.',
    modalDescription:
      'Covers blocking vs. non-blocking assignments, Mealy/Moore FSMs, self-checking testbenches, and RTL synthesis guidelines.',
    codeLanguage: 'SystemVerilog',
    codeSnippet: `typedef enum logic [1:0] {IDLE, RUN, DONE} state_t;
always_ff @(posedge clk or negedge rst_n)
  if (!rst_n) state <= IDLE;
  else        state <= next_state;`,
    bullets: [
      'Verilog fundamentals',
      'Combinational and sequential modeling',
      'FSM design',
      'Testbench development',
      'RTL simulation and synthesis',
    ],
    modules: [
      {
        id: 'verilog-1',
        title: 'Verilog Fundamentals & Data Types',
        summary:
          'Master wire vs. reg, SystemVerilog logic, bit-slicing, parameterizable modules, and 4-state simulation values (0, 1, X, Z).',
        keyFormulaOrNote: 'parameter int WIDTH = 8; logic [WIDTH-1:0] bus;',
      },
      {
        id: 'verilog-2',
        title: 'Blocking (=) vs Non-Blocking (<=)',
        summary:
          'Use blocking (=) inside combinational always @(*) blocks and non-blocking (<=) inside clocked always @(posedge clk) blocks to avoid race conditions.',
        keyFormulaOrNote: 'always @(*) y = a & b;   |   always @(posedge clk) q <= d;',
      },
      {
        id: 'verilog-3',
        title: 'Mealy & Moore FSM Design',
        summary:
          'Structure clean 2-always or 3-always FSM templates with default branch assignments to prevent accidental latch inference.',
        keyFormulaOrNote: 'Moore: outputs(state)   |   Mealy: outputs(state, inputs)',
      },
      {
        id: 'verilog-4',
        title: 'Self-Checking Testbenches',
        summary:
          'Generate deterministic clocks, stimulus tasks, scoreboard assertions, and VCD waveform dumps for automated regression verification.',
        keyFormulaOrNote: 'always #5 clk = ~clk;   assert (dut_out === exp_out);',
      },
      {
        id: 'verilog-5',
        title: 'RTL Simulation & Synthesis Rules',
        summary:
          'Eliminate inferred latches, non-synthesizable delays (#10), and sensitivity list omissions for clean ASIC/FPGA netlists.',
        keyFormulaOrNote: 'Full case + default assignment => Zero unintended latches',
      },
    ],
    quiz: [
      {
        id: 'ver-q1',
        question: 'Which assignment operator should be used inside a clocked sequential always @(posedge clk) block?',
        options: ['Blocking (=)', 'Non-blocking (<=)', 'Continuous assign', 'Force / release'],
        correctIndex: 1,
        explanation:
          'Non-blocking assignments (<=) schedule updates at the end of the active simulation region, accurately modeling parallel edge-triggered flip-flops without race conditions.',
      },
      {
        id: 'ver-q2',
        question: 'What causes an unintended latch to be inferred during RTL synthesis?',
        options: [
          'Using too many parameters',
          'Missing an else or default assignment inside a combinational always @(*) block',
          'Using non-blocking assignments in sequential logic',
          'Instantiating a sub-module with named ports',
        ],
        correctIndex: 1,
        explanation:
          'If a combinational variable is not assigned a value in every conditional branch, synthesis infers a latch to hold its previous value.',
      },
      {
        id: 'ver-q3',
        question: 'In a Moore state machine, the outputs depend on:',
        options: [
          'Current state only',
          'Current inputs only',
          'Both current state and immediate combinational inputs',
          'Clock frequency only',
        ],
        correctIndex: 0,
        explanation:
          'A Moore FSM output is purely a function of the current state register, making it glitch-free with respect to input transitions.',
      },
    ],
  },
  {
    key: 'sta',
    trackLabel: 'Track 04',
    headerTag: 'Track 04 · Static Timing Analysis',
    title: 'Static Timing Analysis (STA)',
    cardSummary:
      'Verify clock-domain timing budgets, resolve violations, and interpret signoff timing reports.',
    modalDescription:
      'Deep dive into SDC constraints, setup/hold slack equations, OCV derates, clock skew, and critical path debugging.',
    codeLanguage: 'SDC',
    codeSnippet: `# SDC Clock Constraint
create_clock -name sys_clk -period 2.5 [get_ports clk]
set_clock_uncertainty 0.15 [get_clocks sys_clk]`,
    bullets: [
      'Timing constraints',
      'Setup and hold time',
      'Clock skew',
      'Critical path analysis',
      'Timing reports',
    ],
    modules: [
      {
        id: 'sta-1',
        title: 'SDC Timing Constraints',
        summary:
          'Define primary clocks, generated clocks, input/output external delays, false paths, and multi-cycle paths in Synopsys Design Constraints.',
        keyFormulaOrNote: 'create_clock -period 2.5 [get_ports clk]',
      },
      {
        id: 'sta-2',
        title: 'Setup & Hold Slack Equations',
        summary:
          'Compute data arrival time vs. required time for worst-case max-delay (setup) and min-delay (hold) timing checks.',
        keyFormulaOrNote: 'Setup Slack = T_req - T_arr = (T_clk + T_skew - T_setup) - (T_cq + T_comb)',
      },
      {
        id: 'sta-3',
        title: 'Clock Skew & Uncertainty',
        summary:
          'Understand positive vs. negative clock skew, jitter, OCV/POCV derates, and Common Path Pessimism Removal (CPPR).',
        keyFormulaOrNote: 'Hold Slack = (T_cq_min + T_comb_min) - (T_hold + T_skew)',
      },
      {
        id: 'sta-4',
        title: 'Critical Path Optimization',
        summary:
          'Fix setup violations via VT-swapping (LVT), cell upsizing, logic restructuring, or retiming; fix hold via delay buffers.',
        keyFormulaOrNote: 'Hold check is frequency-independent!',
      },
      {
        id: 'sta-5',
        title: 'Reading Signoff Timing Reports',
        summary:
          'Trace startpoint, endpoint, path group, cell/net transition slews, fanout, and WNS/TNS across PVT corners.',
        keyFormulaOrNote: 'WNS = Worst Negative Slack   |   TNS = Total Negative Slack',
      },
    ],
    quiz: [
      {
        id: 'sta-q1',
        question: 'If a chip fails a HOLD timing check in silicon, can you fix it by lowering the clock frequency?',
        options: [
          'Yes, slowing the clock always resolves hold violations',
          'No, hold checks occur on the same active clock edge and are independent of clock period',
          'Yes, if you halve the clock frequency',
          'Only if you disable clock gating',
        ],
        correctIndex: 1,
        explanation:
          'Hold time checks verify that new data launched by the current clock edge does not corrupt the previous data still being captured at the same edge—clock period T_clk cancels out.',
      },
      {
        id: 'sta-q2',
        question: 'How does positive clock skew (capture clock arrives later than launch clock) affect timing?',
        options: [
          'Helps setup slack, hurts hold slack',
          'Hurts setup slack, helps hold slack',
          'Helps both setup and hold',
          'Has no effect on either',
        ],
        correctIndex: 0,
        explanation:
          'Delaying the capture clock gives combinational data more time to arrive (improving setup), while making it harder for the next launched signal to wait past T_hold (worsening hold).',
      },
      {
        id: 'sta-q3',
        question: 'Which SDC command informs the STA engine not to time paths between two asynchronous clock domains?',
        options: [
          'set_max_delay',
          'set_clock_groups -asynchronous',
          'set_multicycle_path 2',
          'set_input_delay',
        ],
        correctIndex: 1,
        explanation:
          'set_clock_groups -asynchronous (or set_false_path between clocks) prevents false timing checks between unrelated clock domains synchronized via CDC FIFOs/2-FF synchronizers.',
      },
    ],
  },
  {
    key: 'tcl',
    trackLabel: 'Track 05',
    headerTag: 'Track 05 · TCL Scripting',
    title: 'TCL Scripting',
    cardSummary:
      'Automate synthesis, place-and-route, and timing extraction across industry EDA flows.',
    modalDescription:
      'Automate synthesis, timing report parsing, and netlist queries using TCL lists, dicts, procedures, and EDA tool APIs.',
    codeLanguage: 'TCL',
    codeSnippet: `foreach path [get_timing_paths -max_paths 5] {
  puts "Slack: [get_attribute $path slack]"
}`,
    bullets: [
      'TCL fundamentals',
      'Variables and commands',
      'Loops and procedures',
      'File handling',
      'TCL for EDA tools',
    ],
    modules: [
      {
        id: 'tcl-1',
        title: 'TCL Fundamentals & Substitution',
        summary:
          'Master "everything is a string", command substitution [...], variable substitution $, and grouping with braces {} vs quotes "".',
        keyFormulaOrNote: '{...} prevents substitution   |   "..." allows $ and [...] evaluation',
      },
      {
        id: 'tcl-2',
        title: 'Lists, Arrays & Dictionaries',
        summary:
          'Manipulate design collections with lindex, llength, lsort, lsearch, and store cell attributes in key-value dicts.',
        keyFormulaOrNote: 'set cells [lsort -unique [get_object_name $col]]',
      },
      {
        id: 'tcl-3',
        title: 'Control Flow & Procedures',
        summary:
          'Write reusable EDA helper procs with default arguments, upvar references, and foreach/while iteration loops.',
        keyFormulaOrNote: 'proc report_vio { {thresh 0.0} } { ... }',
      },
      {
        id: 'tcl-4',
        title: 'File I/O & Regex Report Parsing',
        summary:
          'Stream massive STA/power reports using open/gets/regexp to generate automated CSV violation summaries.',
        keyFormulaOrNote: 'regexp {Slack:\\s+(-?\\d+\\.\\d+)} $line -> slack_val',
      },
      {
        id: 'tcl-5',
        title: 'EDA Tool Collection Queries',
        summary:
          'Query physical & logical netlists with foreach_in_collection, get_cells, get_pins, get_timing_paths, and get_attribute.',
        keyFormulaOrNote: 'foreach_in_collection p [get_timing_paths -nworst 10] { ... }',
      },
    ],
    quiz: [
      {
        id: 'tcl-q1',
        question: 'In TCL, what is the difference between grouping with curly braces {} versus double quotes ""?',
        options: [
          'Curly braces prevent variable and command substitution; double quotes allow them',
          'Double quotes prevent variable substitution',
          'Curly braces are only used for comments',
          'They behave identically in all expressions',
        ],
        correctIndex: 0,
        explanation:
          'Curly braces {} defer evaluation and treat contents literally (used for proc bodies, if/foreach blocks, and regexes), whereas "" performs $ and [] substitution.',
      },
      {
        id: 'tcl-q2',
        question: 'Why must EDA engineers use foreach_in_collection instead of standard foreach on [get_cells *]?',
        options: [
          'get_cells returns an opaque EDA collection handle rather than a standard TCL string list',
          'foreach is deprecated in TCL 8.6',
          'foreach_in_collection runs on the GPU',
          'Standard foreach deletes netlist cells',
        ],
        correctIndex: 0,
        explanation:
          'EDA tools return memory-efficient collection pointers; foreach_in_collection iterates over those handles directly without converting millions of objects to strings.',
      },
      {
        id: 'tcl-q3',
        question: 'What does `expr {5 / 2}` evaluate to in TCL?',
        options: ['2.5', '2', '3', 'Syntax Error'],
        correctIndex: 1,
        explanation:
          'Because both operands are integers, TCL performs integer division and returns 2. Use `5.0 / 2` for floating-point 2.5.',
      },
    ],
  },
  {
    key: 'arch',
    trackLabel: 'Track 06',
    headerTag: 'Track 06 · Computer Architecture',
    title: 'Computer Architecture',
    cardSummary:
      'Design pipelined datapaths, cache hierarchies, and modern RISC-V processor cores.',
    modalDescription:
      'Covers RISC-V RV32I ISA, 5-stage pipelining, hazard forwarding, branch prediction, and multi-level cache coherency.',
    codeLanguage: 'RISC-V Assembly',
    codeSnippet: `# RISC-V 5-Stage Pipeline
IF -> ID -> EX -> MEM -> WB
add x5, x6, x7   # R-type ALU operation`,
    bullets: [
      'Instruction set architecture',
      'Processor organization',
      'Pipelining',
      'Memory hierarchy',
      'RISC-V architecture',
    ],
    modules: [
      {
        id: 'arch-1',
        title: 'RISC-V RV32I Instruction Set',
        summary:
          'Decode fixed 32-bit R, I, S, B, U, and J instruction formats, 32 general-purpose registers (x0 hardwired to 0), and load-store architecture.',
        keyFormulaOrNote: 'CPU Time = IC * CPI * T_clk',
      },
      {
        id: 'arch-2',
        title: 'Single-Cycle vs Multi-Cycle Datapath',
        summary:
          'Compare ALU, register file, immediate generator, and control unit sequencing between single-cycle and pipelined datapaths.',
        keyFormulaOrNote: 'Single-cycle T_clk bounded by slowest instruction (lw)',
      },
      {
        id: 'arch-3',
        title: '5-Stage Pipelining & Hazards',
        summary:
          'Overlap IF, ID, EX, MEM, and WB stages; resolve structural, data (RAW), and control hazards via EX/MEM forwarding and stall bubbles.',
        keyFormulaOrNote: 'Load-use hazard requires 1 stall cycle even with forwarding',
      },
      {
        id: 'arch-4',
        title: 'Branch Prediction & Speculation',
        summary:
          'Minimize control hazard flush penalties using BTB, 2-bit saturating counters, and gshare dynamic branch predictors.',
        keyFormulaOrNote: 'Penalty = Misprediction_Rate * Branch_Freq * Flush_Cycles',
      },
      {
        id: 'arch-5',
        title: 'Cache Hierarchy & Coherency',
        summary:
          'Optimize AMAT with direct-mapped vs. set-associative L1/L2 caches, virtual memory TLBs, and MESI multicore coherency.',
        keyFormulaOrNote: 'AMAT = Hit_Time + Miss_Rate * Miss_Penalty',
      },
    ],
    quiz: [
      {
        id: 'arch-q1',
        question: 'In a classic 5-stage RISC-V pipeline with full EX/MEM and MEM/WB forwarding, which hazard still requires a 1-cycle stall?',
        options: [
          'ADD followed immediately by SUB using the ADD result',
          'LW (load word) followed immediately by an ADD using the loaded register',
          'Two independent ADD instructions',
          'SW followed by LW to different addresses',
        ],
        correctIndex: 1,
        explanation:
          'A load instruction only reads data from memory at the end of the MEM stage, which is too late for the very next instruction’s EX stage—requiring a 1-cycle load-use interlock bubble.',
      },
      {
        id: 'arch-q2',
        question: 'What is the value stored in RISC-V register x0 after executing `addi x0, x0, 42`?',
        options: ['42', '0', 'Undefined', 'Raises an illegal instruction trap'],
        correctIndex: 1,
        explanation:
          'In RISC-V, register x0 (zero) is hardwired to 0; writes to x0 are discarded.',
      },
      {
        id: 'arch-q3',
        question: 'Which metric formula represents Average Memory Access Time (AMAT)?',
        options: [
          'Hit Time + Miss Rate * Miss Penalty',
          'Miss Rate * Hit Time',
          'CPI * Clock Period',
          'Miss Penalty / Hit Time',
        ],
        correctIndex: 0,
        explanation:
          'AMAT = Hit Time + (Miss Rate × Miss Penalty), capturing both L1 hit latency and the weighted cost of cache misses.',
      },
    ],
  },
];
