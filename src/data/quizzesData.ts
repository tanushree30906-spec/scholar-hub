import { QuizModule } from '../types';

export const QUIZ_MODULES: QuizModule[] = [
  // Computer Science & AI Modules
  {
    id: 'quiz_cs_01',
    courseId: 'cs',
    title: 'Data Structures, Graph Theory & Big-O Complexity',
    topic: 'Core CS Foundations',
    durationMinutes: 15,
    difficulty: 'Intermediate',
    questionsCount: 5,
    questions: [
      {
        id: 'q_cs_1',
        question: 'What is the worst-case time complexity of searching for an element in a balanced Binary Search Tree (AVL or Red-Black Tree) containing N elements?',
        options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
        correctIndex: 1,
        explanation: 'Because AVL and Red-Black trees maintain a strict balancing factor, the maximum tree height is strictly bounded by O(log N), guaranteeing logarithmic search time even in worst-case scenarios.',
      },
      {
        id: 'q_cs_2',
        question: 'Which of the following graph traversal algorithms computes the shortest path on an unweighted directed graph in O(V + E) time?',
        options: ["Dijkstra's Algorithm", 'Breadth-First Search (BFS)', 'Depth-First Search (DFS)', "Bellman-Ford Algorithm"],
        correctIndex: 1,
        explanation: 'BFS traverses level by level, ensuring that the first time a vertex is reached corresponds directly to the minimal number of edges from the source in an unweighted graph.',
      },
      {
        id: 'q_cs_3',
        question: 'In modern relational and key-value databases, what data structure is most commonly employed for disk-backed indexing due to its high fan-out and minimized disk I/O seeks?',
        options: ['B+ Tree', 'Splay Tree', 'Binary Min-Heap', 'Hash Table with linear probing'],
        correctIndex: 0,
        explanation: 'B+ Trees have huge node fan-out (thousands of keys per disk block) and store all records in leaf nodes linked sequentially, making range queries and block reads exceptionally efficient on SSDs and HDDs.',
      },
      {
        id: 'q_cs_4',
        question: 'In deep neural networks, what is the primary purpose of Residual Connections (Skip Connections) introduced in ResNet?',
        options: [
          'To reduce the total number of trainable weights',
          'To mitigate vanishing / exploding gradient problems across very deep architectures',
          'To replace convolutional layers with recurrent matrix multiplications',
          'To convert floating-point tensors into 8-bit integer quantized representations'
        ],
        correctIndex: 1,
        explanation: 'Residual connections allow gradients to flow directly backwards through the identity identity shortcut, preventing gradients from vanishing as depth increases into hundreds of layers.',
      },
      {
        id: 'q_cs_5',
        question: 'Which CPU scheduling strategy is strictly non-preemptive and provably achieves the minimum average waiting time for a set of stationary processes?',
        options: ['Round Robin (RR)', 'Shortest Job First (SJF) non-preemptive', 'Priority Scheduling with Aging', 'First-Come First-Served (FCFS)'],
        correctIndex: 1,
        explanation: 'By scheduling the shortest burst time first, shorter processes are not stalled behind long tasks, which mathematically minimizes the cumulative sum of waiting intervals across all processes.',
      },
    ],
  },
  {
    id: 'quiz_cs_02',
    courseId: 'cs',
    title: 'Computer Networks, TCP/IP & Distributed Systems',
    topic: 'Systems & Protocols',
    durationMinutes: 12,
    difficulty: 'Advanced',
    questionsCount: 4,
    questions: [
      {
        id: 'q_cs_2_1',
        question: 'In the TCP protocol, what mechanism provides flow control to prevent a fast sender from overwhelming a slow receiver?',
        options: ['Congestion Window (cwnd)', 'Receive Window (rwnd) advertised in TCP header', 'Three-way handshake SYN-ACK sequence', 'Checksum error detection field'],
        correctIndex: 1,
        explanation: 'Flow control is governed by the receive window (rwnd) advertised in TCP packet headers, which informs the sender how much buffer space is currently available at the receiver.',
      },
      {
        id: 'q_cs_2_2',
        question: 'According to Brewer’s CAP Theorem for distributed systems, what two guarantees are typically preserved by traditional CP systems under a network partition?',
        options: ['Consistency & Partition Tolerance', 'Availability & Latency', 'Consistency & Availability', 'Durability & Atomicity'],
        correctIndex: 0,
        explanation: 'During an inevitable network partition (P), a CP system prioritizes strict data consistency (C) over availability (A) by rejecting writes rather than serving stale or conflicting state.',
      },
      {
        id: 'q_cs_2_3',
        question: 'What is the role of the Raft or Paxos consensus protocol in a distributed database cluster?',
        options: [
          'To compress database backup tables on disk',
          'To agree on an identical sequence of state machine log entries among replicated servers',
          'To encrypt TLS traffic between edge proxies and end users',
          'To automatically convert SQL queries into NoSQL JSON documents'
        ],
        correctIndex: 1,
        explanation: 'Consensus protocols like Raft ensure that distributed nodes replicate the exact same log of state transitions even in the presence of node crashes or network message drops.',
      },
      {
        id: 'q_cs_2_4',
        question: 'Which HTTP status code signifies that a server, while acting as a gateway or proxy, did not receive a timely response from an upstream server?',
        options: ['500 Internal Server Error', '502 Bad Gateway', '504 Gateway Timeout', '408 Request Timeout'],
        correctIndex: 2,
        explanation: '504 Gateway Timeout indicates an upstream proxy latency expiration, whereas 502 indicates the upstream server returned an invalid or terminated response.',
      },
    ],
  },

  // Electronics & Communication (ECE)
  {
    id: 'quiz_ece_01',
    courseId: 'ece',
    title: 'Digital Electronics, VLSI & CMOS Logic',
    topic: 'Semiconductor Hardware',
    durationMinutes: 15,
    difficulty: 'Intermediate',
    questionsCount: 4,
    questions: [
      {
        id: 'q_ece_1',
        question: 'In static CMOS logic gates, if an N-input NAND gate is constructed, what is the arrangement of the PMOS and NMOS networks?',
        options: [
          'PMOS in parallel, NMOS in series',
          'PMOS in series, NMOS in parallel',
          'Both PMOS and NMOS in series',
          'Both PMOS and NMOS in parallel'
        ],
        correctIndex: 0,
        explanation: 'In a CMOS NAND gate, the pull-up network consists of PMOS transistors in parallel (any low input pulls output high), and the pull-down network has NMOS in series (both inputs must be high to pull output to ground).',
      },
      {
        id: 'q_ece_2',
        question: 'What is the Nyquist minimum sampling rate required to avoid aliasing for a band-limited continuous signal with a maximum frequency component of 24 kHz?',
        options: ['12 kHz', '24 kHz', '48 kHz', '96 kHz'],
        correctIndex: 2,
        explanation: 'According to the Nyquist-Shannon sampling theorem, the sampling frequency must be at least twice the maximum signal frequency: fs >= 2 * fmax = 2 * 24 kHz = 48 kHz.',
      },
      {
        id: 'q_ece_3',
        question: 'What is the setup time (t_setup) of a flip-flop in synchronous digital design?',
        options: [
          'The minimum time data must remain stable AFTER the active clock edge',
          'The minimum time data must remain stable BEFORE the active clock edge arrives',
          'The propagation delay from clock edge to Q output transition',
          'The clock cycle period divided by two'
        ],
        correctIndex: 1,
        explanation: 'Setup time is the minimum duration the data input signal must be stable prior to the triggering clock edge to ensure correct sampling without entering metastability.',
      },
      {
        id: 'q_ece_4',
        question: 'In an open-loop ideal operational amplifier (Op-Amp), what is the theoretical input impedance and output impedance?',
        options: [
          'Input impedance = 0, Output impedance = Infinite',
          'Input impedance = Infinite, Output impedance = 0',
          'Both input and output impedances are 50 Ohms',
          'Input impedance = Infinite, Output impedance = Infinite'
        ],
        correctIndex: 1,
        explanation: 'An ideal op-amp draws zero input bias current (infinite input impedance) and can drive any load without internal voltage drop (zero output impedance).',
      },
    ],
  },

  // Mechanical & Mechatronics (MECH)
  {
    id: 'quiz_mech_01',
    courseId: 'mech',
    title: 'Applied Thermodynamics, Fluids & Heat Transfer',
    topic: 'Thermal & Fluid Dynamics',
    durationMinutes: 15,
    difficulty: 'Intermediate',
    questionsCount: 4,
    questions: [
      {
        id: 'q_mech_1',
        question: 'Which thermodynamic cycle represents the theoretical upper limit of thermal efficiency for any heat engine operating between two temperature reservoirs T_high and T_low?',
        options: ['Otto Cycle', 'Rankine Cycle', 'Carnot Cycle', 'Diesel Cycle'],
        correctIndex: 2,
        explanation: 'The Carnot cycle consists of two reversible isothermal and two reversible adiabatic processes, achieving the absolute maximum thermodynamic efficiency eta = 1 - (T_low / T_high).',
      },
      {
        id: 'q_mech_2',
        question: 'For steady incompressible fluid flow along a streamline without friction or work transfer, which conservation law states that static pressure + dynamic pressure + hydrostatic head is constant?',
        options: ["Poiseuille's Law", "Bernoulli's Equation", "Navier-Stokes Equation", "Fourier's Law"],
        correctIndex: 1,
        explanation: "Bernoulli's equation expresses the conservation of mechanical energy along an inviscid, incompressible streamline: P + 0.5*rho*v^2 + rho*g*z = Constant.",
      },
      {
        id: 'q_mech_3',
        question: 'In structural mechanics and beam deflection, what is the Moment of Inertia (Second Moment of Area) primarily an indicator of?',
        options: [
          'Resistance to rotational acceleration about an axis',
          'Cross-sectional geometric resistance to bending deflection',
          'Material chemical density and hardness',
          'Thermal expansion coefficient of the metal'
        ],
        correctIndex: 1,
        explanation: 'The second moment of area (I) quantifies how geometric material is distributed relative to the neutral axis, directly determining resistance to bending deformation according to Euler-Bernoulli beam theory: sigma = M*y / I.',
      },
      {
        id: 'q_mech_4',
        question: 'In robotics kinematics, what algorithm converts target Cartesian end-effector coordinates (x, y, z, roll, pitch, yaw) into joint angle motor rotations?',
        options: ['Forward Kinematics', 'Inverse Kinematics (IK)', 'Kalman Filter Localization', 'Proportional-Integral-Derivative (PID)'],
        correctIndex: 1,
        explanation: 'Inverse Kinematics calculates the required internal actuator/joint angles needed to position and orient the robot tip or tool at a specified point in 3D operational space.',
      },
    ],
  },

  // Biotechnology & Computational Biology (BIOTECH)
  {
    id: 'quiz_bio_01',
    courseId: 'biotech',
    title: 'Molecular Genetics, CRISPR & Recombinant DNA',
    topic: 'Biotech Principles',
    durationMinutes: 15,
    difficulty: 'Intermediate',
    questionsCount: 4,
    questions: [
      {
        id: 'q_bio_1',
        question: 'What biological function does the Protospacer Adjacent Motif (PAM) sequence serve in the bacterial CRISPR-Cas9 defense system?',
        options: [
          'It acts as the promoter binding site for RNA Polymerase',
          'It is a mandatory 2-6 base pair DNA tag required for Cas9 endonuclease binding and cleavage',
          'It codes for the nuclear localization signal (NLS)',
          'It degrades excess guide RNA after genomic insertion'
        ],
        correctIndex: 1,
        explanation: 'Cas9 requires the presence of a PAM sequence (e.g., 5-NGG-3 for SpCas9) immediately adjacent to the protospacer target site in foreign DNA to license double-stranded DNA unwinding and cleavage.',
      },
      {
        id: 'q_bio_2',
        question: 'In Polymerase Chain Reaction (PCR), what is the typical purpose of the 72°C elongation stage?',
        options: [
          'To denature the double-stranded DNA template into single strands',
          'To allow sequence-specific forward and reverse primers to anneal',
          'To provide optimal kinetic temperature for Taq DNA Polymerase to synthesize the nascent strand',
          'To deactivate contaminating protease enzymes'
        ],
        correctIndex: 2,
        explanation: 'Thermus aquaticus (Taq) DNA polymerase exhibits maximum catalytic synthesis activity around 72°C, adding complementary dNTPs to extend the primed DNA strands.',
      },
      {
        id: 'q_bio_3',
        question: 'In enzyme kinetics following the Michaelis-Menten model, what does the parameter Km (Michaelis constant) represent?',
        options: [
          'The maximum catalytic turnover velocity Vmax',
          'The substrate concentration at which the reaction velocity reaches half of Vmax',
          'The total concentration of enzyme present in the reaction vessel',
          'The activation energy barrier in kJ/mol'
        ],
        correctIndex: 1,
        explanation: 'Km equals the substrate concentration [S] at which the initial velocity v = 0.5 * Vmax. A lower Km indicates higher affinity between enzyme and substrate.',
      },
      {
        id: 'q_bio_4',
        question: 'In bioinformatics, what does the E-value (Expect value) returned by a BLAST sequence alignment search represent?',
        options: [
          'The exact percentage sequence identity between query and subject',
          'The number of distinct alignments expected to occur by chance with a score equal or greater in a random database of that size',
          'The molecular weight of the aligned amino acid chain',
          'The evolutionary distance in millions of years'
        ],
        correctIndex: 1,
        explanation: 'An E-value close to zero (e.g. 1e-50) indicates that the observed sequence similarity is statistically significant and extraordinarily unlikely to arise by random sequence composition.',
      },
    ],
  },

  // Business Administration & Analytics (BUSINESS)
  {
    id: 'quiz_biz_01',
    courseId: 'business',
    title: 'Financial Valuation, Capital Budgeting & Analytics',
    topic: 'Corporate Finance & Strategy',
    durationMinutes: 15,
    difficulty: 'Intermediate',
    questionsCount: 4,
    questions: [
      {
        id: 'q_biz_1',
        question: 'In discounted cash flow (DCF) enterprise valuation, which discount rate is applied to discount unlevered free cash flows (FCFF)?',
        options: [
          'Cost of Equity (Ke) derived via CAPM',
          'Weighted Average Cost of Capital (WACC)',
          'Risk-free Treasury yield rate',
          'Historical return on invested capital (ROIC)'
        ],
        correctIndex: 1,
        explanation: 'Because unlevered free cash flows belong to all capital providers (both debt and equity holders), they must be discounted at the Weighted Average Cost of Capital (WACC).',
      },
      {
        id: 'q_biz_2',
        question: 'When evaluating mutually exclusive capital investment projects, why is Net Present Value (NPV) generally preferred over Internal Rate of Return (IRR)?',
        options: [
          'NPV is easier to calculate manually without a computer',
          'IRR implicitly assumes intermediate cash flows are reinvested at the project IRR rather than the firm cost of capital',
          'IRR cannot be computed if cash flows are positive',
          'NPV does not take into account the time value of money'
        ],
        correctIndex: 1,
        explanation: 'The IRR reinvestment assumption can severely overstate returns on highly profitable projects, whereas NPV conservatively and realistically assumes reinvestment at the actual cost of capital.',
      },
      {
        id: 'q_biz_3',
        question: 'In predictive analytics and machine learning for business customer churn, what does the AUC-ROC metric evaluate?',
        options: [
          'The runtime memory usage of the SQL query',
          'The model ability to discriminate between churning and non-churning customers across all classification probability thresholds',
          'The total revenue generated per user',
          'The standard deviation of monthly billing statements'
        ],
        correctIndex: 1,
        explanation: 'The Area Under the Receiver Operating Characteristic (AUC-ROC) evaluates true positive rate versus false positive rate across all decision thresholds, providing an invariant measure of discriminatory power.',
      },
      {
        id: 'q_biz_4',
        question: 'In marketing economics, what fundamental condition indicates that a SaaS company acquisition model is economically sound and scalable?',
        options: [
          'Customer Acquisition Cost (CAC) is 3x higher than Customer Lifetime Value (LTV)',
          'Customer Lifetime Value (LTV) is at least 3x greater than Customer Acquisition Cost (CAC)',
          'Payback period exceeds 5 years',
          'Gross margins are below 20%'
        ],
        correctIndex: 1,
        explanation: 'A healthy SaaS metric benchmark requires LTV:CAC >= 3:1 alongside a CAC payback period under 12-14 months to ensure sustainable operating profitability after accounting for churn and overhead.',
      },
    ],
  },

  // Civil & Environmental Engineering (CIVIL)
  {
    id: 'quiz_civ_01',
    courseId: 'civil',
    title: 'Structural Mechanics, Geotechnical & Soil Mechanics',
    topic: 'Civil Infrastructure',
    durationMinutes: 15,
    difficulty: 'Intermediate',
    questionsCount: 4,
    questions: [
      {
        id: 'q_civ_1',
        question: 'According to Terzaghi’s principle of effective stress in saturated soils, effective stress (sigma\') equals:',
        options: [
          'Total stress (sigma) plus pore water pressure (u)',
          'Total stress (sigma) minus pore water pressure (u)',
          'Pore water pressure divided by total overburden stress',
          'Specific gravity of soil solids multiplied by water unit weight'
        ],
        correctIndex: 1,
        explanation: 'Effective stress is the stress transmitted solely through soil grain-to-grain contact points, given by sigma\' = sigma - u. Changes in shear strength and volume compression are governed exclusively by effective stress.',
      },
      {
        id: 'q_civ_2',
        question: 'In reinforced concrete design, why is steel reinforcement embedded primarily in the tension zone of a flexural beam?',
        options: [
          'Concrete has negligible tensile strength compared to its compressive strength',
          'Steel prevents thermal heat loss during curing',
          'Concrete shrinks while steel expands',
          'To increase the dead weight of the foundation'
        ],
        correctIndex: 0,
        explanation: 'Plain concrete has high compressive strength but very low tensile strength (roughly 10% of compressive). Steel rebar carries tensile stresses once concrete cracks in tension.',
      },
      {
        id: 'q_civ_3',
        question: 'In seismic structural engineering, what is the primary role of a base isolation system placed between building foundations and superstructure?',
        options: [
          'To increase the building natural fundamental frequency into the ground motion resonance band',
          'To decouple the structure from horizontal ground shaking, lengthening the natural period and dramatically reducing floor accelerations',
          'To make the building completely rigid and non-flexible',
          'To convert seismic vibrations into electrical grid power'
        ],
        correctIndex: 1,
        explanation: 'Base isolators (elastomeric bearings or friction pendulums) provide horizontal flexibility, shifting the fundamental period of the structure beyond predominant earthquake frequency bands, minimizing internal inter-story drift.',
      },
      {
        id: 'q_civ_4',
        question: 'In hydraulic and open channel flow, what dimensionless number distinguishes laminar, critical, and super-critical free surface flow?',
        options: ['Mach Number', 'Froude Number (Fr)', 'Prandtl Number', 'Euler Number'],
        correctIndex: 1,
        explanation: 'The Froude number Fr = v / sqrt(g * D) relates inertial to gravitational forces in open channels. Fr < 1 is subcritical (tranquil), Fr = 1 is critical, and Fr > 1 is supercritical (rapid / shooting flow).',
      },
    ],
  },
];
