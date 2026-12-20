import { DownloadResource, StudentProfile } from '../types';
import { VIDEO_LECTURES } from './learningData';

// Generate YouTube Download entries dynamically from VIDEO_LECTURES
const YOUTUBE_DOWNLOAD_RESOURCES: DownloadResource[] = VIDEO_LECTURES.flatMap((lec) => [
  {
    id: `yt_pdf_${lec.id}`,
    courseId: lec.courseId,
    title: `${lec.title} [YouTube Lecture Handout]`,
    category: 'YouTube Lecture Notes' as const,
    fileType: 'PDF' as const,
    size: lec.pdfNotesSize,
    downloadCount: 4210,
    description: `Complete transcript, formulas, and diagrams extracted from ${lec.institution}'s YouTube lecture (${lec.youtubeUrl}). Saves 98% mobile data!`,
    youtubeId: lec.youtubeId,
    youtubeUrl: lec.youtubeUrl,
    videoDuration: lec.duration,
    instructor: lec.instructor,
    institution: lec.institution,
    generateContent: (student: StudentProfile) => `========================================================================
JANCONNECT OFFICIAL YOUTUBE LECTURE DOWNLOAD (COMPRESSED PDF/MD)
========================================================================
Student Name:     ${student.name} (${student.rollNumber})
Institution:      ${student.college}
Enrolled Stream:  ${student.courseName}
Lecture Title:    ${lec.title}
Instructor:       ${lec.instructor}
Source Academy:   ${lec.institution}
Original Video:   ${lec.youtubeUrl} (Duration: ${lec.duration})
Downloaded On:    ${new Date().toLocaleString()}
Offline Bandwidth: 98% Bandwidth Saved vs 1080p stream
========================================================================

TIMESTAMPS & TOPICAL BREAKDOWN:
${lec.keyTimestamps.map((t) => `[${t.time}] ${t.topic}`).join('\n')}

========================================================================
COMPREHENSIVE LECTURE TRANSCRIPTION & TECHNICAL NOTES:
========================================================================
${lec.lectureSummaryNotes}
`,
  },
  {
    id: `yt_aud_${lec.id}`,
    courseId: lec.courseId,
    title: `${lec.title} [YouTube Audio Podcast Briefing]`,
    category: 'YouTube Audio Pod' as const,
    fileType: 'MP3 Script' as const,
    size: lec.compressedAudioSize,
    downloadCount: 3120,
    description: `Audio narrative summary and podcast transcript of ${lec.title} from YouTube. Optimized for low-net offline listening.`,
    youtubeId: lec.youtubeId,
    youtubeUrl: lec.youtubeUrl,
    videoDuration: lec.duration,
    instructor: lec.instructor,
    institution: lec.institution,
    generateContent: (student: StudentProfile) => `========================================================================
JANCONNECT YOUTUBE AUDIO PODCAST & TRANSCRIPT PACKET
========================================================================
Lecture Title:    ${lec.title}
Instructor:       ${lec.instructor}
University:       ${lec.institution}
YouTube Channel:  ${lec.youtubeUrl}
Prepared for:     ${student.name} | ${student.college}
========================================================================

AUDIO SPEECH SYNTHESIS NARRATION:
${lec.audioSynthesisScript}

TECHNICAL ESSENTIALS & FORMULAS:
${lec.lectureSummaryNotes}
`,
  },
]);

export const DOWNLOAD_RESOURCES: DownloadResource[] = [
  ...YOUTUBE_DOWNLOAD_RESOURCES,
  // Computer Science & AI
  {
    id: 'dl_cs_01',
    courseId: 'cs',
    title: 'Data Structures & Algorithms Master Cheat Sheet',
    category: 'Formula Cheat Sheet',
    fileType: 'MD',
    size: '142 KB',
    downloadCount: 3840,
    description: 'Comprehensive Big-O complexity tables, graph algorithms (Dijkstra, Bellman-Ford, Floyd-Warshall), tree balancing invariants, and DP recurrence formulas.',
    generateContent: (student: StudentProfile) => `# DATA STRUCTURES & ALGORITHMIC COMPLEXITY
Prepared for: ${student.name} (${student.rollNumber})
Institution: ${student.college}
Course: ${student.courseName}
Generated on: ${new Date().toLocaleDateString()}

========================================================================
1. ASYMPTOTIC TIME & SPACE COMPLEXITY MATRIX
========================================================================
Data Structure         | Access   | Search   | Insertion | Deletion | Space
------------------------------------------------------------------------
Array                  | O(1)     | O(N)     | O(N)      | O(N)     | O(N)
Singly Linked List     | O(N)     | O(N)     | O(1)*     | O(1)*    | O(N)
Doubly Linked List     | O(N)     | O(N)     | O(1)      | O(1)     | O(N)
Hash Table (avg)       | N/A      | O(1)     | O(1)      | O(1)     | O(N)
Hash Table (worst)     | N/A      | O(N)     | O(N)      | O(N)     | O(N)
Binary Search Tree (avg)| O(log N)| O(log N) | O(log N)  | O(log N) | O(N)
BST (worst unbalanced) | O(N)     | O(N)     | O(N)      | O(N)     | O(N)
AVL / Red-Black Tree   | O(log N) | O(log N) | O(log N)  | O(log N) | O(N)
B-Tree / B+ Tree       | O(log N) | O(log N) | O(log N)  | O(log N) | O(N)
Binary Min/Max Heap    | N/A      | O(N)     | O(log N)  | O(log N) | O(N)

========================================================================
2. ESSENTIAL GRAPH ALGORITHMS
========================================================================
A. Breadth-First Search (BFS):
   Time: O(V + E) | Space: O(V)
   Applications: Shortest path on unweighted graphs, cycle detection, bipartite check.

B. Depth-First Search (DFS):
   Time: O(V + E) | Space: O(V)
   Applications: Topological sorting, strongly connected components (Tarjan / Kosaraju).

C. Dijkstra's Shortest Path:
   Time: O((V + E) log V) using priority queue min-heap.
   Constraint: Non-negative edge weights only.

D. Bellman-Ford Shortest Path:
   Time: O(V * E) | Space: O(V)
   Handles negative weights and detects negative weight cycles in graphs.

========================================================================
3. DYNAMIC PROGRAMMING RECURRENCE PATTERNS
========================================================================
A. 0/1 Knapsack:
   DP[i][w] = max(DP[i-1][w], val[i] + DP[i-1][w - wt[i]])  if wt[i] <= w

B. Longest Common Subsequence (LCS):
   if (S1[i] == S2[j]): DP[i][j] = 1 + DP[i-1][j-1]
   else: DP[i][j] = max(DP[i-1][j], DP[i][j-1])
`,
  },
  {
    id: 'dl_cs_02',
    courseId: 'cs',
    title: 'Operating Systems & Distributed Systems Exam Archive (Solved)',
    category: 'Past Exam Papers',
    fileType: 'TXT',
    size: '280 KB',
    downloadCount: 2490,
    description: 'Past university semester exam questions with verified full-length solutions covering concurrency, mutexes, virtual memory paging, and Raft consensus.',
    generateContent: (student: StudentProfile) => `CAMPUS ACADEMIC REPOSITORY - SOLVED PREVIOUS YEAR QUESTIONS
Student: ${student.name} | Roll No: ${student.rollNumber}
College: ${student.college}
Course: Computer Science & Engineering / Systems Stream
================================================================

QUESTION 1: Explain the Banker's Algorithm for Deadlock Avoidance.
ANSWER:
The Banker's Algorithm simulates resource allocation for each process
to test for a 'Safe State' where all processes can eventually complete.
Data Structures:
1. Available[m]: Available instances of resource type R_j.
2. Max[n][m]: Maximum demand of process P_i for resource R_j.
3. Allocation[n][m]: Currently allocated resources to P_i.
4. Need[n][m] = Max[n][m] - Allocation[n][m].
A state is safe if there exists a sequence <P1, P2, ... Pn> such that for
each P_i, Need[i] <= Available + sum(Allocation[k] for k < i).

QUESTION 2: What causes Thrashing in Virtual Memory Paging?
ANSWER:
Thrashing occurs when total memory allocated to active processes is less
than the sum of their Working Sets. The CPU spends more time swapping
pages in and out of swap space on disk than executing actual instructions.
Remedy: Implement Working Set Model or Page-Fault Frequency (PFF) strategy.

QUESTION 3: Contrast Mutex locks and Counting Semaphores.
ANSWER:
A Mutex is a locking mechanism with ownership (the thread that acquires it
must release it). A Semaphore is a signaling mechanism without ownership
allowing up to N concurrent threads.
`,
  },
  {
    id: 'dl_cs_03',
    courseId: 'cs',
    title: 'Hackathon Project Pitch Deck & Architectural Blueprint',
    category: 'Project Blueprint',
    fileType: 'MD',
    size: '95 KB',
    downloadCount: 1820,
    description: 'Proven technical pitch outline, system architecture markdown template, and judging criteria checklist tailored for top hackathons.',
    generateContent: (student: StudentProfile) => `# HACKATHON SYSTEM DESIGN SPECIFICATION
Project: Autonomous Distributed Workflow Engine
Team Lead: ${student.name} (${student.email})
Affiliation: ${student.college}

## 1. Executive Summary & Problem Statement
Modern data engineering pipelines suffer from single-point-of-failure bottlenecks.
Our system introduces an asynchronous, event-driven orchestrator built on Raft consensus.

## 2. High-Level Architecture
[Client App] ---> [API Gateway / Envoy]
                      |
        +-------------+-------------+
        |                           |
[Worker Pool A]              [Worker Pool B]
        |                           |
        +-------------+-------------+
                      v
            [Persistent Raft Log]
                      |
              [Distributed KV]

## 3. Technology Stack
- Frontend: Vite + React 19 + Tailwind CSS
- Runtime: Node.js / TypeScript + Express
- Database: Redis Cluster + PostgreSQL
- Monitoring: Prometheus + OpenTelemetry metrics

## 4. Judging Rubric Alignment
- Technical Complexity: Custom distributed log implementation
- Innovation: Real-time conflict resolution
- Usability: 2-click deployment pipeline
`,
  },

  // Electronics & Communication
  {
    id: 'dl_ece_01',
    courseId: 'ece',
    title: 'VLSI & Digital Signal Processing Formula Handbook',
    category: 'Formula Cheat Sheet',
    fileType: 'MD',
    size: '165 KB',
    downloadCount: 1940,
    description: 'CMOS propagation delay equations, setup/hold slack equations, Z-transform pairs, and FIR/IIR filter design guidelines.',
    generateContent: (student: StudentProfile) => `# VLSI & SIGNAL PROCESSING QUICK REFERENCE
Student: ${student.name} (${student.rollNumber})
Department: Electronics & Communication Engineering

1. CMOS INVERTER CHARACTERISTICS
- Propagation Delay: t_pd = (t_pHL + t_pLH) / 2
- Dynamic Power Dissipation: P_dyn = alpha * C_L * V_DD^2 * f_clk
- Static Leakage Power: P_stat = I_leak * V_DD

2. TIMING CONSTRAINTS
- Setup Time Check: T_clk >= T_cq + T_comb_max + T_setup - T_skew
- Hold Time Check: T_cq + T_comb_min >= T_hold + T_skew

3. DISCRETE-TIME FOURIER & Z-TRANSFORM
- DTFT: X(e^j*omega) = sum_{n=-inf}^{inf} x[n] * e^{-j*omega*n}
- Z-Transform: X(z) = sum_{n=-inf}^{inf} x[n] * z^{-n}
- Nyquist Rate: f_s >= 2 * f_max
`,
  },

  // Mechanical & Mechatronics
  {
    id: 'dl_mech_01',
    courseId: 'mech',
    title: 'Thermodynamics & Machine Design Engineering Tables',
    category: 'Formula Cheat Sheet',
    fileType: 'TXT',
    size: '185 KB',
    downloadCount: 2210,
    description: 'Steam tables summary, Otto/Diesel/Rankine cycle thermal efficiency formulas, beam deflection relations, and gear ratio calculations.',
    generateContent: (student: StudentProfile) => `THERMODYNAMICS & MACHINE DESIGN REFERENCE TABLES
Authorized Academic Copy: ${student.name}
College: ${student.college}

========================================================================
1. THERMODYNAMIC CYCLES & EFFICIENCY FORMULAS
========================================================================
- Carnot Efficiency: eta = 1 - (T_C / T_H)
- Otto Cycle Efficiency: eta = 1 - (1 / r^(gamma - 1)), where r = V1/V2
- Diesel Cycle Efficiency: eta = 1 - (1 / r^(gamma - 1)) * [(r_c^gamma - 1) / (gamma * (r_c - 1))]
- First Law of Thermodynamics: delta_U = Q - W
- Entropy Change (Ideal Gas): delta_S = C_v * ln(T2/T1) + R * ln(V2/V1)

========================================================================
2. MECHANICS OF DEFORMABLE BODIES & BEAM DEFLECTION
========================================================================
- Euler-Bernoulli Flexure: (M / I) = (sigma / y) = (E / R)
- Torsion Formula: (T / J) = (tau / r) = (G * theta / L)
- Cantilever with point load at free end: Max Deflection y_max = (P * L^3) / (3 * E * I)
- Simply supported beam with central point load: y_max = (P * L^3) / (48 * E * I)
`,
  },

  // Biotechnology
  {
    id: 'dl_bio_01',
    courseId: 'biotech',
    title: 'CRISPR Gene Editing & Cell Culture Protocol Handbook',
    category: 'Syllabus & Notes',
    fileType: 'MD',
    size: '210 KB',
    downloadCount: 1670,
    description: 'Step-by-step wet-lab guide for sgRNA design, Cas9 ribonucleoprotein electroporation, sterile mammalian cell culture, and PCR validation.',
    generateContent: (student: StudentProfile) => `# BIOTECHNOLOGY PROTOCOLS & LABORATORY SOP
Investigator: ${student.name}
Institution: ${student.college}
Course: Biotechnology & Life Sciences

## 1. Single Guide RNA (sgRNA) Design Principles
- Select 20-nucleotide target upstream of 5'-NGG PAM site.
- Ensure GC content is within 40% - 60%.
- Screen for minimal off-target cleavage using NCBI BLAST or Benchling.

## 2. Electroporation of RNP Complexes into HEK293T
- Incubation: Mix Cas9 protein with sgRNA at 1:1.2 molar ratio at 25°C for 10 min.
- Cell density: 2 x 10^5 cells per 20 micro-liter nucleofection pulse.
- Recovery: Seed immediately in pre-warmed complete DMEM with 10% FBS.

## 3. T7 Endonuclease I (T7E1) Mismatch Cleavage Assay
- PCR amplify genomic locus around predicted cut site (500-800 bp).
- Denature at 95°C and slowly re-anneal to form hetero-duplexes.
- Digest with T7E1 at 37°C for 20 min and run on 2% agarose gel.
`,
  },

  // Business Administration
  {
    id: 'dl_biz_01',
    courseId: 'business',
    title: 'Financial Valuation (DCF & LBO) Excel Model Blueprint',
    category: 'Templates & SOPs',
    fileType: 'TXT',
    size: '130 KB',
    downloadCount: 2890,
    description: 'Three-statement financial modeling template, discounted cash flow valuation structure, WACC calculation framework, and sensitivity tables.',
    generateContent: (student: StudentProfile) => `FINANCIAL VALUATION & DCF MODELING SPECIFICATION
Analyst: ${student.name}
Business Program: ${student.college}

========================================================================
1. DISCOUNTED CASH FLOW (DCF) STRUCTURE
========================================================================
Step 1: Project Unlevered Free Cash Flows (UFCF) for 5-Year Horizon
  UFCF = EBIT * (1 - Tax Rate) + D&A - Capital Expenditures (CapEx) - delta_NWC

Step 2: Calculate Weighted Average Cost of Capital (WACC)
  WACC = (E / V) * Ke + (D / V) * Kd * (1 - Tax Rate)
  Where Ke = Rf + Beta * (Rm - Rf)

Step 3: Estimate Terminal Value (TV)
  Gordon Growth: TV = (UFCF_n * (1 + g)) / (WACC - g)
  Exit Multiple: TV = EBITDA_n * Target EV/EBITDA multiple

Step 4: Enterprise Value to Equity Value Bridge
  Equity Value = Enterprise Value - Total Debt + Cash & Equivalents - Minority Interest
  Implied Share Price = Equity Value / Diluted Shares Outstanding
`,
  },

  // Universal Scholarship & Competition SOP
  {
    id: 'dl_all_01',
    courseId: 'all',
    title: 'Scholarship Statement of Purpose (SOP) & Essay Winning Template',
    category: 'Templates & SOPs',
    fileType: 'MD',
    size: '88 KB',
    downloadCount: 4950,
    description: 'Peer-reviewed 4-paragraph Statement of Purpose structure proven for winning prestigious national and international technical scholarships.',
    generateContent: (student: StudentProfile) => `# SCHOLARSHIP STATEMENT OF PURPOSE (SOP) MASTER TEMPLATE
Applicant: ${student.name}
College: ${student.college}
Major / Stream: ${student.courseName}
Academic Standing: CGPA ${student.cgpa}/10.0

------------------------------------------------------------------------
PARAGRAPH 1: ACADEMIC PASSION & FORMATIVE TRIGGER
"During my academic journey at ${student.college}, I realized that theoretical
mastery in ${student.courseName} becomes transformative only when applied to
real-world societal bottlenecks. Specifically, my work on [INSERT CORE PROJECT/TOPIC]
sparked my commitment to engineering solutions that directly impact [TARGET DOMAIN]."

PARAGRAPH 2: TECHNICAL RIGOR & DEMONSTRATED MILESTONES
"Maintaining a cumulative GPA of ${student.cgpa} across rigorous coursework, I have
focused on both deep fundamentals and practical implementation. Key milestones include:
- Technical initiative: [Project Name], achieving [Quantified Outcome, e.g., 40% latency reduction]
- Extracurricular leadership: Collaborating in peer hackathons and academic study cohorts."

PARAGRAPH 3: ALIGNMENT WITH SCHOLARSHIP MISSION
"The [NAME OF SCHOLARSHIP] is uniquely positioned to bridge my current capabilities
and my ambition to [SPECIFIC LONG TERM CAREER GOAL]. With this grant, I will direct
resources toward specialized equipment, research publications, and conference dissemination."

PARAGRAPH 4: FUTURE VISION & RECIPROCAL GIVING
"In the next 3 to 5 years, I aim to lead innovative initiatives in ${student.courseName}.
Receiving this honor will not only propel my academic trajectory but also enable me to
mentor younger students from underrepresented backgrounds at ${student.college}."
`,
  },
];
