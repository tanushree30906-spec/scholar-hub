import { VideoLecture } from '../types';

export const VIDEO_LECTURES: VideoLecture[] = [
  // Computer Science & AI
  {
    id: 'vid_cs_01',
    courseId: 'cs',
    title: 'MIT 6.006: Introduction to Algorithms & Dynamic Programming',
    topic: 'Algorithms & Data Structures',
    instructor: 'Prof. Erik Demaine & Dr. Jason Ku',
    institution: 'Massachusetts Institute of Technology (MIT OpenCourseWare)',
    duration: '52:14',
    youtubeId: 'zaRkONvyGr8',
    youtubeUrl: 'https://www.youtube.com/watch?v=zaRkONvyGr8',
    videoSizeEstimate: '420 MB (1080p Stream)',
    compressedAudioSize: '12.4 MB (64kbps MP3)',
    pdfNotesSize: '1.8 MB (Handout & Transcripts)',
    description: 'Master dynamic programming paradigms: memoization vs bottom-up tabulation, recurrence formulas, Bellman-Ford shortest paths, and subproblem DAG topology.',
    keyTimestamps: [
      { time: '00:00', topic: 'Course Welcome & Optimal Substructure Principle' },
      { time: '08:45', topic: 'Fibonacci Sequence & Memoization Overhead' },
      { time: '21:10', topic: 'Shortest Paths on Directed Acyclic Graphs (DAGs)' },
      { time: '36:20', topic: 'Guessing and Subproblem Dependencies' },
      { time: '48:30', topic: 'Complexity Matrix & Summary' },
    ],
    lectureSummaryNotes: `# MIT 6.006: DYNAMIC PROGRAMMING & SHORTEST PATHS
Instructor: Prof. Erik Demaine | MIT OpenCourseWare
Focus Area: Algorithms and Complexity Design

1. CORE DEFINITION: DYNAMIC PROGRAMMING (DP)
- DP is essentially recursion without repetition.
- Two fundamental ingredients:
  a. Optimal Substructure: An optimal solution to any instance contains optimal solutions to subproblems.
  b. Overlapping Subproblems: The total space of distinct subproblems is polynomial (often O(N) or O(N^2)), even though a naive recursion tree branches exponentially.

2. THE 5-STEP DP RECIPE:
Step 1: Define Subproblems (State representation). Count number of subproblems.
Step 2: Relate Subproblem Solutions via Recurrence (State transition).
Step 3: Establish Topological Order (Base cases to target).
Step 4: Analyze Time Complexity: (Number of Subproblems) * (Time per subproblem transition).
Step 5: Reconstruct Solution (Backpointers / Traceback table).

3. FIBONACCI BENCHMARK:
- Naive Tree: T(N) = T(N-1) + T(N-2) = Theta(2^(0.694 * N)) operations!
- Memoized DP: Memo table size N. Each calculation takes O(1) time after lookup.
- Total Complexity: O(N) Time, O(N) Auxiliary Space.
- Tabulation Space Optimization: Keep only the previous 2 values -> O(1) Space!

4. SHORTEST PATHS ON DAGs:
- If a graph G=(V,E) has no directed cycles, topological sort orders vertices so all edges point left-to-right.
- DP recurrence: delta(s, v) = min_{(u, v) in E} { delta(s, u) + w(u, v) }
- Runs in strictly O(V + E) linear time!`,
    audioSynthesisScript: `Welcome to this compressed audio summary of MIT 6.006 on Dynamic Programming. Dynamic programming is fundamentally recursion with memoization—saving past work so we never solve the same subproblem twice. When designing an algorithm, always follow the five-step recipe: define the subproblem state, formulate the recurrence relation, ensure a topological evaluation order, calculate the time complexity as subproblems multiplied by transition time, and finally, reconstruct the optimum choice using backpointers. In acyclic graphs, topological sorting enables shortest path calculation in linear order V plus E time.`,
  },
  {
    id: 'vid_cs_02',
    courseId: 'cs',
    title: 'Stanford CS231n: Convolutional Neural Networks & Backpropagation',
    topic: 'Deep Learning & Computer Vision',
    instructor: 'Dr. Fei-Fei Li & Andrej Karpathy',
    institution: 'Stanford University Artificial Intelligence Laboratory',
    duration: '1:04:12',
    youtubeId: 'vT1JzLTH4G4',
    youtubeUrl: 'https://www.youtube.com/watch?v=vT1JzLTH4G4',
    videoSizeEstimate: '580 MB (1080p Stream)',
    compressedAudioSize: '15.1 MB (64kbps MP3)',
    pdfNotesSize: '2.6 MB (Formula Reference)',
    description: 'Computational graphs, analytical chain rule backpropagation, gradient descent vectorization, convolutional kernels, stride, padding, and feature map dimensions.',
    keyTimestamps: [
      { time: '00:00', topic: 'Computational Graphs & Upstream Gradients' },
      { time: '14:20', topic: 'Multivariate Chain Rule & Jacobian Matrices' },
      { time: '29:45', topic: 'Convolution Operation: Filters, Stride, Padding' },
      { time: '45:10', topic: 'Output Dimension Formula: (W - F + 2P)/S + 1' },
      { time: '58:00', topic: 'Pooling Layers & Non-Linear Activation (ReLU)' },
    ],
    lectureSummaryNotes: `# STANFORD CS231N: COMPUTATIONAL GRAPHS & CONVOLUTIONS
Instructors: Dr. Fei-Fei Li, Andrej Karpathy | Stanford University

1. ANALYTICAL BACKPROPAGATION ON COMPUTATIONAL GRAPHS:
- Forward Pass: Compute intermediate scalar / tensor outputs.
- Backward Pass: Compute gradient of loss with respect to all internal parameters.
- Local Gradient Rule:
  Downstream Gradient = (Upstream Gradient) * (Local Gradient)
- Add Gate: Gradient Distributor (passes upstream gradient unchanged to both branches).
- Max Gate: Gradient Router (routes full upstream gradient to the maximum input, 0 to others).
- Multiply Gate: Gradient Switcher (scales upstream gradient by the opposite operand).

2. CONVOLUTIONAL ARITHMETIC FORMULA:
- Input volume size: W x W x D (Width x Height x Depth)
- Filter spatial size: F x F
- Stride: S
- Amount of Zero-Padding: P
- Output dimension formula:
  Output Spatial Size = [ (W - F + 2*P) / S ] + 1
- Number of trainable parameters per Conv layer:
  (F * F * D_in + 1) * K_filters (where +1 accounts for the bias term).

3. SPATIAL ADVANTAGES OVER DENSE LAYERS:
- Parameter sharing: The same filter weights slide across the entire image.
- Translation equivariance: Shift in input features causes equivalent shift in feature activations.`,
    audioSynthesisScript: `Welcome to Stanford CS231n audio lecture on Convolutional Neural Networks and Backpropagation. In modern deep learning, analytical gradients flow through computational graphs using the chain rule. Remember the three fundamental operators: addition gates distribute gradients equally, max gates route the full gradient to the dominant path, and multiplication gates switch operands. When calculating convolutional output dimensions, use the golden formula: input width minus filter size plus two times padding, divided by stride, plus one. This ensures precise receptive field mapping.`,
  },

  // Electronics & Communication (ECE)
  {
    id: 'vid_ece_01',
    courseId: 'ece',
    title: 'NPTEL: CMOS Digital Integrated Circuit Design & Timing Closure',
    topic: 'VLSI & Semiconductor Circuits',
    instructor: 'Prof. Sudeb Dasgupta',
    institution: 'IIT Roorkee / NPTEL National Portal',
    duration: '48:30',
    youtubeId: 'qR_eG7m7yQ8',
    youtubeUrl: 'https://www.youtube.com/watch?v=qR_eG7m7yQ8',
    videoSizeEstimate: '390 MB (1080p Stream)',
    compressedAudioSize: '11.2 MB (64kbps MP3)',
    pdfNotesSize: '1.9 MB (Circuit Schematics)',
    description: 'Static CMOS inverter sizing, noise margins, pull-up vs pull-down network symmetry, dynamic power consumption equations, and setup/hold slack.',
    keyTimestamps: [
      { time: '00:00', topic: 'CMOS Inverter Transfer Characteristics (VTC)' },
      { time: '11:15', topic: 'Noise Margins NM_H and NM_L Calculation' },
      { time: '22:40', topic: 'Carrier Mobility Ratio & PMOS/NMOS Width Sizing' },
      { time: '34:10', topic: 'Dynamic vs Static Power Dissipation Equations' },
      { time: '42:00', topic: 'Setup & Hold Time Timing Violations' },
    ],
    lectureSummaryNotes: `# NPTEL / IIT ROORKEE: CMOS VLSI INTEGRATED CIRCUITS
Instructor: Prof. Sudeb Dasgupta | Department of ECE

1. CMOS INVERTER VOLTAGE TRANSFER CHARACTERISTIC (VTC):
- Operating regions of PMOS and NMOS:
  * Vin = 0 (Logic 0): PMOS in linear/triode, NMOS in cutoff. Vout = VDD.
  * Vin = VDD (Logic 1): PMOS in cutoff, NMOS in linear/triode. Vout = 0V.
  * Vin = Switching Threshold V_M: Both PMOS and NMOS operate in Saturation!

2. SIZING CRITERIA (W_p / W_n RATIO):
- Electron mobility (mu_n) in silicon is roughly 2.5 to 3 times hole mobility (mu_p).
- For symmetric propagation delay (t_pHL = t_pLH) and mid-rail threshold V_M = VDD/2:
  (W_p / L_p) / (W_n / L_n) = mu_n / mu_p ~= 2.5 to 3.0.

3. POWER CONSUMPTION MECHANICS:
- Dynamic Power: P_dyn = alpha * C_L * VDD^2 * f_clk
  (Where alpha is the switching activity factor, C_L is load capacitance).
- Short-Circuit Power: P_sc = I_peak * VDD * t_rise/fall
- Static Leakage Power: P_stat = I_leak * VDD (predominant in sub-10nm FinFETs).

4. SYNCHRONOUS TIMING CONSTRAINTS:
- Setup Constraint: T_clk >= T_cq + T_comb_max + T_setup - T_skew
- Hold Constraint: T_cq + T_comb_min >= T_hold + T_skew`,
    audioSynthesisScript: `In this compressed audio lesson on CMOS VLSI circuits, we examine the static complementary inverter. Because electron mobility exceeds hole mobility by roughly three to one, PMOS transistor channels must be sized three times wider than NMOS to equalize rise and fall propagation delays. Dynamic power scales quadratically with supply voltage and linearly with clock frequency. For synchronous flip-flops, setup time guarantees that incoming data settles before the active clock edge, preventing metastability.`,
  },

  // Mechanical & Mechatronics (MECH)
  {
    id: 'vid_mech_01',
    courseId: 'mech',
    title: 'MIT 2.001: Mechanics of Materials & Beam Deflection Analysis',
    topic: 'Solid Mechanics & Structural Deflection',
    instructor: 'Prof. Simona Socrate',
    institution: 'MIT Department of Mechanical Engineering',
    duration: '50:40',
    youtubeId: 'pCqZ4jVqCq8',
    youtubeUrl: 'https://www.youtube.com/watch?v=pCqZ4jVqCq8',
    videoSizeEstimate: '410 MB (1080p Stream)',
    compressedAudioSize: '12.1 MB (64kbps MP3)',
    pdfNotesSize: '2.1 MB (Stress-Strain Charts)',
    description: 'Euler-Bernoulli beam theory, shear force and bending moment diagrams (SFD/BMD), flexural stress distribution, and moment of inertia integration.',
    keyTimestamps: [
      { time: '00:00', topic: 'Euler-Bernoulli Beam Hypotheses & Neutral Axis' },
      { time: '12:30', topic: 'Shear Force & Bending Moment Equilibrium' },
      { time: '24:15', topic: 'Flexural Stress Equation: sigma = M*y / I' },
      { time: '38:00', topic: 'Second Moment of Area (I) for I-Beams & Rectangles' },
      { time: '46:20', topic: 'Boundary Conditions for Cantilever & Supported Beams' },
    ],
    lectureSummaryNotes: `# MIT 2.001: MECHANICS OF MATERIALS & BEAM FLEXURE
Instructor: Prof. Simona Socrate | MIT Mechanical Engineering

1. EULER-BERNOULLI BEAM ASSUMPTIONS:
- Plane sections normal to the longitudinal neutral axis remain plane and normal after bending deformation.
- Deformations are small; transverse shear strains are assumed negligible for slender beams (L/h > 10).

2. THE FLEXURE FORMULA:
  sigma = - (M * y) / I_z
- sigma: Longitudinal normal bending stress at distance y from neutral surface.
- M: Internal resultant bending moment at that specific cross-section.
- y: Perpendicular distance from neutral centroid axis.
- I_z: Second moment of area about the neutral axis: I = integral(y^2 * dA).
  * For solid rectangle of width b and height h: I = (b * h^3) / 12.

3. GOVERNING DEFLECTION DIFFERENTIAL EQUATION:
  E * I * (d^2 v / dx^2) = M(x)
- First integration yields beam rotation / slope: theta(x) = dv/dx.
- Second integration yields transverse deflection: v(x).

4. STANDARD DEFLECTION SOLUTIONS:
- Cantilever with tip load P: v_max = (P * L^3) / (3 * E * I) at x = L.
- Simply supported with central point load P: v_max = (P * L^3) / (48 * E * I) at midpoint.`,
    audioSynthesisScript: `Welcome to this engineering audio briefing on Euler-Bernoulli beam flexure. Under bending loads, normal stresses vary linearly across the beam depth, reaching zero at the neutral centroidal axis and maximum at outer fibers. The fundamental formula states normal stress equals bending moment multiplied by distance from the neutral axis, divided by the second moment of area. For rectangular profiles, moment of inertia scales with the cube of height, explaining why taller beams resist deflection far more effectively than wider ones.`,
  },

  // Biotechnology & Computational Biology (BIOTECH)
  {
    id: 'vid_bio_01',
    courseId: 'biotech',
    title: 'Harvard Bio 101: Recombinant DNA, CRISPR-Cas9 & Gene Editing',
    topic: 'Molecular Genetics & Synthetic Biology',
    instructor: 'Prof. Robert Lue & George Church Lab',
    institution: 'Harvard Department of Molecular & Cellular Biology',
    duration: '46:15',
    youtubeId: '2pp17E4E-O8',
    youtubeUrl: 'https://www.youtube.com/watch?v=2pp17E4E-O8',
    videoSizeEstimate: '380 MB (1080p Stream)',
    compressedAudioSize: '10.8 MB (64kbps MP3)',
    pdfNotesSize: '2.0 MB (Color Diagram Guide)',
    description: 'Mechanisms of CRISPR RNA and tracrRNA guide complexing, Cas9 endonuclease double-strand break repair (NHEJ vs HDR), and PAM recognition.',
    keyTimestamps: [
      { time: '00:00', topic: 'Bacterial Adaptive Immune Memory: CRISPR Locus' },
      { time: '10:20', topic: 'Single Guide RNA (sgRNA) Construction' },
      { time: '21:15', topic: 'PAM (NGG) Sequence Identification & DNA Melting' },
      { time: '32:40', topic: 'Non-Homologous End Joining (NHEJ) Knockout' },
      { time: '41:00', topic: 'Homology-Directed Repair (HDR) Knock-in Editing' },
    ],
    lectureSummaryNotes: `# HARVARD UNIVERSITY: CRISPR-CAS9 GENOMIC ENGINEERING
Instructors: Prof. Robert Lue & George Church Lab | Harvard MCB

1. CR-RNA AND TRACR-RNA COMPLEXATION:
- In native Streptococcus pyogenes, CRISPR repeat-spacer arrays are transcribed as pre-crRNA.
- tracrRNA pairs with pre-crRNA repeats, cleaved by RNase III to generate mature dual-RNA guides.
- In synthetic biotechnology, these are fused into a single chimeric single-guide RNA (sgRNA, ~100 nt).

2. ENZYMATIC ACTION OF CAS9:
- Cas9 contains two catalytic endonuclease domains:
  a. RuvC domain: Cleaves non-complementary strand (3 nt upstream of PAM).
  b. HNH domain: Cleaves target complementary strand.
- Result: Sharp double-strand DNA break (DSB).

3. CELLULAR REPAIR PATHWAYS:
- Pathway A: Non-Homologous End Joining (NHEJ)
  * Error-prone ligation without template.
  * Causes insertion/deletion (indel) frame-shifts, resulting in gene knock-out.
- Pathway B: Homology-Directed Repair (HDR)
  * High-fidelity repair utilizing supplied homologous donor template.
  * Enables precise point mutation correction or transgenic knock-in. Active primarily in S/G2 phase.`,
    audioSynthesisScript: `This audio review covers bacterial CRISPR Cas9 systems adapted for targeted eukaryotic genome editing. Cas9 endonuclease is targeted by a synthetic twenty-nucleotide single guide RNA sequence. Crucially, cleavage requires an adjacent three-nucleotide protospacer adjacent motif, or PAM sequence, typically 5-prime NGG. Once Cas9 generates a double-stranded break, cellular host mechanisms either induce non-homologous end joining for gene knockout or homology-directed repair with an exogenous donor for precise genetic replacement.`,
  },

  // Business Administration & Data Analytics (BUSINESS)
  {
    id: 'vid_biz_01',
    courseId: 'business',
    title: 'NYU Stern: Corporate Finance, Valuation & Cost of Capital (WACC)',
    topic: 'Valuation & Capital Budgeting',
    instructor: 'Prof. Aswath Damodaran',
    institution: 'NYU Stern School of Business',
    duration: '55:20',
    youtubeId: 'F3qUaQ_0hQ8',
    youtubeUrl: 'https://www.youtube.com/watch?v=F3qUaQ_0hQ8',
    videoSizeEstimate: '460 MB (1080p Stream)',
    compressedAudioSize: '13.2 MB (64kbps MP3)',
    pdfNotesSize: '2.2 MB (Valuation Model Sheet)',
    description: 'Discounted Cash Flow (DCF), unlevered free cash flow mechanics, cost of equity via Capital Asset Pricing Model (CAPM), beta regression, and debt tax shields.',
    keyTimestamps: [
      { time: '00:00', topic: 'Philosophies of Valuation: Intrinsic vs Relative' },
      { time: '12:10', topic: 'Unlevered Free Cash Flow (FCFF) Derivation' },
      { time: '25:30', topic: 'Estimating Cost of Equity: Risk-free rate, Beta, Equity Risk Premium' },
      { time: '39:40', topic: 'After-tax Cost of Debt & Optimal Capital Structure' },
      { time: '49:15', topic: 'Terminal Value & Gordon Growth Model Trap' },
    ],
    lectureSummaryNotes: `# NYU STERN: CORPORATE VALUATION & COST OF CAPITAL
Instructor: Prof. Aswath Damodaran | NYU Stern School of Business

1. INTRINSIC VALUATION PRINCIPLE:
- The value of any operational asset is the present value of its expected future cash flows, discounted at a rate reflecting risk.

2. UNLEVERED FREE CASH FLOW TO FIRM (FCFF):
  FCFF = EBIT * (1 - t) + D&A - CapEx - delta_NWC
- EBIT * (1 - t): Net Operating Profit After Taxes (NOPAT).
- Add back non-cash Depreciation & Amortization.
- Subtract Capital Expenditures required to sustain operational capacity.
- Subtract net additions to Operating Working Capital.

3. WEIGHTED AVERAGE COST OF CAPITAL (WACC):
  WACC = [E / (D + E)] * K_e + [D / (D + E)] * K_d * (1 - t)
- Cost of Equity K_e via CAPM: K_e = R_f + Beta * (ERP)
- Effective after-tax Cost of Debt reflects interest expense tax shield: K_d * (1 - t).

4. TERMINAL VALUE BOUNDARY:
- Terminal Value represents cash flow beyond explicit forecast horizon (years 5 to 10).
- Terminal growth rate g CANNOT exceed the nominal GDP growth rate of the macro economy!`,
    audioSynthesisScript: `Welcome to this compressed audio guide based on Professor Aswath Damodaran corporate finance lectures at NYU Stern. When calculating intrinsic enterprise valuation, unlevered free cash flows represent cash available to both equity and debt holders after operational reinvestment. These cash flows must be discounted at the Weighted Average Cost of Capital. Always ensure your terminal perpetual growth rate remains conservative and strictly below long-term GDP growth.`,
  },

  // Civil & Environmental Engineering (CIVIL)
  {
    id: 'vid_civ_01',
    courseId: 'civil',
    title: 'UC Berkeley: Structural Dynamics, Seismic Base Isolation & Damping',
    topic: 'Seismic Mechanics & Earthquake Engineering',
    instructor: 'Prof. Anil K. Chopra',
    institution: 'UC Berkeley Department of Civil & Environmental Engineering',
    duration: '51:10',
    youtubeId: 'm4XpQ9k8E_8',
    youtubeUrl: 'https://www.youtube.com/watch?v=m4XpQ9k8E_8',
    videoSizeEstimate: '430 MB (1080p Stream)',
    compressedAudioSize: '12.0 MB (64kbps MP3)',
    pdfNotesSize: '2.3 MB (Spectral Response Curves)',
    description: 'Single Degree of Freedom (SDOF) response spectrum, resonant vibration mitigation, elastomeric bearing base isolation, and viscous damper dissipation.',
    keyTimestamps: [
      { time: '00:00', topic: 'Ground Acceleration & Equation of Motion' },
      { time: '14:20', topic: 'Response Spectrum & Natural Fundamental Period' },
      { time: '28:10', topic: 'Decoupling Superstructure: Elastomeric Base Isolators' },
      { time: '40:30', topic: 'Viscous Fluid Dampers & Hysteretic Energy Dissipation' },
      { time: '47:00', topic: 'Inter-story Drift Reduction in Tall Buildings' },
    ],
    lectureSummaryNotes: `# UC BERKELEY: STRUCTURAL DYNAMICS & SEISMIC ISOLATION
Instructor: Prof. Anil K. Chopra | UC Berkeley Civil Engineering

1. DYNAMIC EQUATION OF MOTION (SDOF):
  m * u''(t) + c * u'(t) + k * u(t) = - m * u''_g(t)
- m: Superstructure effective modal mass.
- c: Viscous damping coefficient (c = 2 * zeta * m * omega_n).
- k: Lateral frame stiffness.
- u''_g(t): Ground motion earthquake acceleration record.

2. PHILOSOPHY OF SEISMIC BASE ISOLATION:
- Traditional seismic design increases structural strength and ductility to survive severe plastic deformation.
- Base Isolation alters the fundamental dynamic response by placing flexible bearings beneath foundation columns.
- Effect on Response Spectrum:
  * Shifts natural period T_n from 0.4s (resonance peak of typical ground shakes) to 2.5s–3.0s.
  * Drastically reduces floor accelerations and prevents non-structural damage.

3. DAMPING SYSTEMS:
- Fluid viscous dampers dissipate seismic energy through high-velocity fluid orificing without adding unwanted static stiffness.`,
    audioSynthesisScript: `This audio synthesis reviews structural seismic dynamics and earthquake engineering. In earthquake ground shaking, inertial forces depend directly on the structural natural period relative to ground excitation frequencies. Base isolation decouples the building from horizontal ground motion, lengthening the natural period out of destructive acceleration peaks. Supplemental viscous dampers further absorb kinetic energy, drastically minimizing inter-story drifts and protecting structural integrity.`,
  },
];
