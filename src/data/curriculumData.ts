import { CurriculumTopic } from '../types';

export const CURRICULUM_TOPICS: CurriculumTopic[] = [
  // Computer Science & AI (cs)
  {
    id: 'top_cs_01',
    courseId: 'cs',
    title: 'Dynamic Programming & Recurrence Relations',
    moduleName: 'Algorithms & Complexity (Unit 3)',
    estimatedHours: 12,
    difficulty: 'Intermediate',
    keyConcepts: [
      'Optimal Substructure & Overlapping Subproblems',
      'Memoization Top-Down vs Bottom-Up Tabulation',
      'Shortest Path on DAGs',
      '0/1 Knapsack & Longest Common Subsequence (LCS)'
    ],
    lectureId: 'vid_cs_01',
    quizId: 'quiz_cs_01',
  },
  {
    id: 'top_cs_02',
    courseId: 'cs',
    title: 'Convolutional Neural Networks & Backpropagation',
    moduleName: 'Deep Learning & Vision (Unit 4)',
    estimatedHours: 14,
    difficulty: 'Advanced',
    keyConcepts: [
      'Computational Graphs & Analytical Gradients',
      'Convolutional Kernels, Stride & Zero-Padding',
      'Backprop Vectorization & Batch Normalization',
      'Cross-Entropy Loss & Adam Optimizer'
    ],
    lectureId: 'vid_cs_02',
    quizId: 'quiz_cs_01',
  },
  {
    id: 'top_cs_03',
    courseId: 'cs',
    title: 'Data Structures: Self-Balancing Trees & Heaps',
    moduleName: 'Core Data Structures (Unit 1)',
    estimatedHours: 10,
    difficulty: 'Foundational',
    keyConcepts: [
      'AVL Trees & Red-Black Rotations',
      'Min/Max Binary Heaps & Heapify in O(N)',
      'Hash Map Collision Resolution & Amortized O(1)',
      'Trie Data Structures for Prefix Search'
    ],
    quizId: 'quiz_cs_01',
  },
  {
    id: 'top_cs_04',
    courseId: 'cs',
    title: 'Operating Systems & Thread Concurrency',
    moduleName: 'Systems Architecture (Unit 2)',
    estimatedHours: 12,
    difficulty: 'Intermediate',
    keyConcepts: [
      'Virtual Memory & Multi-Level Page Tables',
      'Mutexes, Semaphores & Deadlock Coffman Conditions',
      'Process Scheduling (Round Robin, CFS)',
      'Inter-Process Communication (Pipes & Sockets)'
    ],
  },
  {
    id: 'top_cs_05',
    courseId: 'cs',
    title: 'Database Relational Algebra & Indexing',
    moduleName: 'Database Engineering (Unit 3)',
    estimatedHours: 8,
    difficulty: 'Foundational',
    keyConcepts: [
      'BCNF & 3NF Normalization Principles',
      'B+ Tree Indexing vs Hash Indexes',
      'ACID Guarantees & Two-Phase Locking (2PL)',
      'Query Optimizer & Cost-Based Execution Plans'
    ],
  },
  {
    id: 'top_cs_06',
    courseId: 'cs',
    title: 'Distributed Systems & Raft Consensus',
    moduleName: 'Cloud & Distributed Computing (Unit 5)',
    estimatedHours: 16,
    difficulty: 'Advanced',
    keyConcepts: [
      'CAP Theorem & Eventual Consistency',
      'Raft Leader Election & Log Replication',
      'Vector Clocks & Distributed Transactions',
      'gRPC, Protocol Buffers & Idempotent RPCs'
    ],
  },

  // Electronics & Communication (ece)
  {
    id: 'top_ece_01',
    courseId: 'ece',
    title: 'CMOS VLSI Inverter Design & Timing Constraints',
    moduleName: 'Digital VLSI Systems (Unit 1)',
    estimatedHours: 12,
    difficulty: 'Intermediate',
    keyConcepts: [
      'MOSFET Switching Thresholds & Saturation Regions',
      'Propagation Delay (tpLH, tpHL) & Dynamic Power (CV^2f)',
      'Setup & Hold Time Slack Analysis in Synchronous Clocks',
      'Verilog RTL Synthesis & Floorplanning'
    ],
    lectureId: 'vid_ece_01',
    quizId: 'quiz_ece_01',
  },
  {
    id: 'top_ece_02',
    courseId: 'ece',
    title: 'ARM Cortex-M Embedded Architecture & Interrupts',
    moduleName: 'Embedded Microcontrollers (Unit 2)',
    estimatedHours: 10,
    difficulty: 'Intermediate',
    keyConcepts: [
      'NVIC Priority Grouping & ISR Latency',
      'Memory-Mapped I/O, UART, SPI & I2C Peripherals',
      'Direct Memory Access (DMA) Zero-CPU Transfers',
      'FreeRTOS Context Switching & Task Queues'
    ],
    lectureId: 'vid_ece_02',
    quizId: 'quiz_ece_01',
  },
  {
    id: 'top_ece_03',
    courseId: 'ece',
    title: 'Digital Signal Processing (FFT & Digital Filter Design)',
    moduleName: 'Signals & Communications (Unit 3)',
    estimatedHours: 14,
    difficulty: 'Advanced',
    keyConcepts: [
      'Z-Transform Stability & Pole-Zero Plots',
      'Radix-2 Cooley-Tukey Fast Fourier Transform (FFT)',
      'FIR Linear Phase Filter Windowing (Hamming, Kaiser)',
      'IIR Butterworth & Chebyshev Bilinear Transformation'
    ],
    quizId: 'quiz_ece_01',
  },
  {
    id: 'top_ece_04',
    courseId: 'ece',
    title: 'Analog Op-Amp Topologies & Negative Feedback',
    moduleName: 'Analog Microelectronics (Unit 1)',
    estimatedHours: 8,
    difficulty: 'Foundational',
    keyConcepts: [
      'Virtual Short & Open-Loop Gain Roll-off',
      'Inverting, Non-Inverting & Instrumentation Amplifiers',
      'Slew Rate, Gain-Bandwidth Product & Phase Margin',
      'Active Bandpass & Low-pass Filter Synthesis'
    ],
  },

  // Mechanical & Mechatronics (mech)
  {
    id: 'top_mech_01',
    courseId: 'mech',
    title: 'CFD Navier-Stokes Discretization & Turbulence',
    moduleName: 'Fluid Mechanics & Aerodynamics (Unit 3)',
    estimatedHours: 15,
    difficulty: 'Advanced',
    keyConcepts: [
      'Navier-Stokes Conservation Equations',
      'Finite Volume Method (FVM) Cell Formulations',
      'Reynolds-Averaged Navier-Stokes (RANS) k-epsilon',
      'Boundary Layer Separation & Lift-Drag Drag Polars'
    ],
    lectureId: 'vid_mech_01',
    quizId: 'quiz_mech_01',
  },
  {
    id: 'top_mech_02',
    courseId: 'mech',
    title: 'Finite Element Analysis (FEA) & Stress Tensors',
    moduleName: 'Solid Mechanics & Structural Analysis (Unit 2)',
    estimatedHours: 12,
    difficulty: 'Intermediate',
    keyConcepts: [
      'Von Mises Yield Criterion & Principal Stresses',
      'Stiffness Matrix Assembly [K]{u} = {F}',
      'Isoparametric Elements & Numerical Gaussian Quadrature',
      'Mesh Convergence & Stress Singularity Remediation'
    ],
    lectureId: 'vid_mech_02',
    quizId: 'quiz_mech_01',
  },
  {
    id: 'top_mech_03',
    courseId: 'mech',
    title: 'Thermodynamic Power Cycles (Rankine, Brayton, Carnot)',
    moduleName: 'Applied Thermal Systems (Unit 1)',
    estimatedHours: 10,
    difficulty: 'Foundational',
    keyConcepts: [
      'First & Second Laws of Thermodynamics',
      'Rankine Cycle with Reheat & Regenerative Feed Heating',
      'Brayton Cycle Gas Turbine Pressure Ratios',
      'Exergy Analysis & Isentropic Turbine Efficiency'
    ],
    quizId: 'quiz_mech_01',
  },

  // Biotechnology (biotech)
  {
    id: 'top_bio_01',
    courseId: 'biotech',
    title: 'CRISPR-Cas9 Gene Editing & Ribonucleoprotein Transfection',
    moduleName: 'Molecular Genetics & Genetic Engineering (Unit 3)',
    estimatedHours: 14,
    difficulty: 'Advanced',
    keyConcepts: [
      'Single Guide RNA (sgRNA) Design & PAM Motifs (5\'-NGG-3\')',
      'Double-Strand Break Repair (NHEJ vs HDR Knock-in)',
      'Off-Target Cleavage Mitigation (High-Fidelity Cas9)',
      'Lentiviral & Lipid Nanoparticle Delivery Platforms'
    ],
    lectureId: 'vid_bio_01',
    quizId: 'quiz_bio_01',
  },
  {
    id: 'top_bio_02',
    courseId: 'biotech',
    title: 'Bioprocess Kinetics & Stirred Tank Fermentation',
    moduleName: 'Biochemical Engineering (Unit 2)',
    estimatedHours: 11,
    difficulty: 'Intermediate',
    keyConcepts: [
      'Monod Microbial Growth Kinetics & Yield Coefficients',
      'Volumetric Mass Transfer Coefficient (kLa) & Aeration',
      'Fed-Batch Substrate Feeding Strategies',
      'Downstream Tangential Flow Filtration & Chromatography'
    ],
    lectureId: 'vid_bio_02',
    quizId: 'quiz_bio_01',
  },

  // Business Administration & Data Analytics (business)
  {
    id: 'top_biz_01',
    courseId: 'business',
    title: 'Discounted Cash Flow (DCF) & Corporate Valuation',
    moduleName: 'Managerial Finance & Capital Markets (Unit 2)',
    estimatedHours: 12,
    difficulty: 'Intermediate',
    keyConcepts: [
      'Weighted Average Cost of Capital (WACC) & CAPM Beta',
      'Free Cash Flow to Firm (FCFF) Projection Tables',
      'Terminal Value (Gordon Growth vs Exit EBITDA Multiple)',
      'Sensitivity Matrix & Monte Carlo Valuation'
    ],
    lectureId: 'vid_biz_01',
    quizId: 'quiz_biz_01',
  },
  {
    id: 'top_biz_02',
    courseId: 'business',
    title: 'Predictive Business Analytics & Econometric Regression',
    moduleName: 'Business Analytics & Decision Science (Unit 3)',
    estimatedHours: 13,
    difficulty: 'Intermediate',
    keyConcepts: [
      'Ordinary Least Squares (OLS) & Gauss-Markov Assumptions',
      'Logistic Regression & Customer Churn Odds Ratios',
      'A/B Experimentation Hypothesis Testing & p-values',
      'Customer Lifetime Value (LTV) to CAC Ratio Modeling'
    ],
    lectureId: 'vid_biz_02',
    quizId: 'quiz_biz_01',
  },

  // Civil & Sustainable Urban Engineering (civil)
  {
    id: 'top_civ_01',
    courseId: 'civil',
    title: 'Reinforced Concrete Limit State Design (IS 456 / ACI)',
    moduleName: 'Structural Mechanics & Concrete Technology (Unit 2)',
    estimatedHours: 14,
    difficulty: 'Intermediate',
    keyConcepts: [
      'Singular & Double Reinforced Beam Moment Capacities',
      'Shear Reinforcement Design & Diagonal Tension',
      'Short & Slender Column Interaction Curves',
      'Serviceability Limit States (Deflection & Crack Width)'
    ],
    lectureId: 'vid_civ_01',
    quizId: 'quiz_civ_01',
  },
  {
    id: 'top_civ_02',
    courseId: 'civil',
    title: 'Geotechnical Soil Mechanics & Shallow/Deep Foundations',
    moduleName: 'Geotechnical Engineering (Unit 3)',
    estimatedHours: 12,
    difficulty: 'Intermediate',
    keyConcepts: [
      'Terzaghi Bearing Capacity Theory & General Shear Failure',
      'Mohr-Coulomb Shear Strength (Cohesion c, Friction Angle phi)',
      'One-Dimensional Terzaghi Consolidation & Settlement Time',
      'Driven vs Bored Cast-in-Situ Pile End Bearing & Skin Friction'
    ],
    lectureId: 'vid_civ_02',
    quizId: 'quiz_civ_01',
  },
];
