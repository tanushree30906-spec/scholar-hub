import { CourseCatalogItem } from '../types';

export const COURSES_CATALOG: CourseCatalogItem[] = [
  // ==========================================
  // COMPUTER SCIENCE & AI (cs)
  // ==========================================
  {
    id: 'cat_cs_01',
    courseId: 'cs',
    title: 'Design and Analysis of Algorithms',
    provider: 'NPTEL / SWAYAM',
    instructor: 'Prof. Madhavan Mukund',
    institution: 'Chennai Mathematical Institute & IIT Madras',
    isFree: true,
    priceDisplay: '100% Free / Govt. SWAYAM',
    rating: 4.9,
    reviewCount: 34200,
    enrolledStudents: 112500,
    level: 'Intermediate',
    durationWeeks: 12,
    weeklyEffortHours: 4,
    certificateOffered: true,
    syllabusAlignmentPercentage: 98,
    description: 'Master core algorithmic design paradigms: divide-and-conquer, dynamic programming recurrences, greedy strategy, graph BFS/DFS, minimum spanning trees, and NP-completeness proofs.',
    modules: [
      {
        title: 'Module 1: Asymptotic Analysis & Recurrences',
        duration: '3 hours',
        topics: ['Big-O, Omega, Theta definitions', 'Master Theorem for divide-and-conquer', 'Substitution and recursion-tree proofs'],
      },
      {
        title: 'Module 2: Dynamic Programming Paradigms',
        duration: '4.5 hours',
        topics: ['Overlapping subproblems & optimal substructure', '0/1 Knapsack & Subset Sum', 'Longest Common Subsequence (LCS)', 'Matrix Chain Multiplication'],
      },
      {
        title: 'Module 3: Advanced Graph Algorithms',
        duration: '4 hours',
        topics: ['Dijkstra with binary heaps', 'Bellman-Ford & negative cycles', 'Floyd-Warshall all-pairs shortest paths', 'Kruskal and Prim MST'],
      },
      {
        title: 'Module 4: Intractability & NP-Completeness',
        duration: '3.5 hours',
        topics: ['Polynomial-time verification (P vs NP)', 'Polynomial reductions', '3-SAT to Vertex Cover and Clique'],
      },
    ],
    prerequisites: ['Data Structures (Stacks, Queues, Binary Trees)', 'Basic Discrete Mathematics & Mathematical Induction'],
    skillsLearned: ['Algorithm Optimization', 'Time & Space Complexity Proofs', 'Dynamic Programming', 'Graph Theory', 'Technical Interview Prep'],
    enrollmentUrl: 'https://nptel.ac.in/courses/106106131',
    estimatedStreamingDataMB: 2800,
    compressedPdfSizeKB: 96,
    compressedAudioSizeMB: 5.2,
    audioDurationMinutes: 16,
    compressedAudioNarrative: `Welcome to the JanConnect audio study guide for Design and Analysis of Algorithms, taught by Professor Madhavan Mukund. In this ultra-compact audio breakdown, we synthesize twelve weeks of university lectures into core principles so you can study anywhere with zero video data usage.

First, asymptotic complexity. Remember that Big-O gives an asymptotic upper bound, Omega gives the lower bound, and Theta gives the tight bound. When solving divide-and-conquer recurrences of the form T of n equals a T of n over b plus f of n, apply the Master Theorem by comparing log base b of a with the exponent of f of n.

Second, dynamic programming. The two essential properties are optimal substructure and overlapping subproblems. For the zero-one knapsack problem with capacity W and n items, the recurrence relation is: dp of i, w equals the maximum of dp of i minus one, w, and value of i plus dp of i minus one, w minus weight of i. This computes the optimal packing in Big-O of n times W pseudo-polynomial time.

Third, graph traversal. Dijkstra's algorithm uses a priority queue and solves single-source shortest paths on non-negative edge graphs in Big-O of E plus V log V time. If negative weights are present, switch to Bellman-Ford, which relaxes all edges V minus 1 times in Big-O of V times E time and detects negative-weight cycles.

Review these invariants before your semester exam. This audio capsule saved you approximately two point eight gigabytes of mobile data.`,
    condensedNotesText: `# Design & Analysis of Algorithms — Compact University Study Notes
*Course: B.Tech CSE / AI | Alignment: 98% (IIT/NIT/Anna Univ/VTU Syllabus)*
*Instructor: Prof. Madhavan Mukund (CMI / IIT Madras)*

---

### 1. Asymptotic Notation & Master Theorem
* **Big-O Definition**: $f(n) = O(g(n)) \\iff \\exists c > 0, n_0 > 0$ such that $0 \\le f(n) \\le c \\cdot g(n), \\forall n \\ge n_0$.
* **Master Theorem**: For $T(n) = aT(n/b) + f(n)$ where $a \\ge 1, b > 1$:
  1. If $f(n) = O(n^{\\log_b a - \\epsilon})$, then $T(n) = \\Theta(n^{\\log_b a})$.
  2. If $f(n) = \\Theta(n^{\\log_b a} \\log^k n)$, then $T(n) = \\Theta(n^{\\log_b a} \\log^{k+1} n)$.
  3. If $f(n) = \\Omega(n^{\\log_b a + \\epsilon})$ and $a f(n/b) \\le c f(n)$ for $c < 1$, then $T(n) = \\Theta(f(n))$.

---

### 2. Dynamic Programming (DP) Core Recurrences
#### A. 0/1 Knapsack Problem
* **State**: $DP[i][w]$ = maximum value using a subset of items $\{1, \\dots, i\}$ with weight limit $w$.
* **Recurrence**:
  $$DP[i][w] = \\max(DP[i-1][w], v_i + DP[i-1][w - w_i]) \\quad \\text{if } w_i \\le w$$
* **Complexity**: Time $O(nW)$, Space $O(W)$ using 1D rolling array.

#### B. Longest Common Subsequence (LCS)
* **Recurrence**:
  $$LCS[i][j] = \\begin{cases} 1 + LCS[i-1][j-1] & \\text{if } X[i] == Y[j] \\\\ \\max(LCS[i-1][j], LCS[i][j-1]) & \\text{otherwise} \\end{cases}$$

---

### 3. Graph Algorithms Comparison Table
| Algorithm | Graph Type | Negative Weights? | Time Complexity | Auxiliary Space |
| :--- | :--- | :--- | :--- | :--- |
| **Dijkstra** | Directed / Undirected | No | $O((V+E)\\log V)$ | $O(V)$ |
| **Bellman-Ford**| Directed / Undirected | Yes | $O(V \\cdot E)$ | $O(V)$ |
| **Floyd-Warshall**| All-Pairs Shortest Path | Yes (No neg cycles) | $O(V^3)$ | $O(V^2)$ |
| **Kruskal (MST)**| Undirected weighted | Yes | $O(E \\log E)$ | $O(V)$ Disjoint Set |
| **Prim (MST)** | Undirected weighted | Yes | $O(E \\log V)$ | $O(V)$ Min-Heap |

---

### 4. Practice Exam Questions
1. **Prove that Dijkstra fails on graphs with negative weights.** Give a 3-vertex counterexample.
2. **Derive the time complexity of Matrix Chain Multiplication** using the memoized table versus naive recursive evaluation.
`,
  },
  {
    id: 'cat_cs_02',
    courseId: 'cs',
    title: 'Deep Learning Specialization by Andrew Ng',
    provider: 'Coursera',
    instructor: 'Prof. Andrew Ng',
    institution: 'DeepLearning.AI & Stanford Online',
    isFree: false,
    priceDisplay: '₹2,499 / mo (Financial Aid Available)',
    originalPrice: '₹4,999 / mo',
    rating: 4.9,
    reviewCount: 145000,
    enrolledStudents: 850000,
    level: 'Intermediate',
    durationWeeks: 16,
    weeklyEffortHours: 5,
    certificateOffered: true,
    syllabusAlignmentPercentage: 96,
    description: 'World-renowned five-course sequence covering Neural Networks, Hyperparameter Tuning, Convolutional Neural Networks (CNNs), and Sequence Models (RNNs, LSTMs, Transformers).',
    modules: [
      {
        title: 'Course 1: Neural Networks and Deep Learning',
        duration: '4 weeks',
        topics: ['Vectorized Logistic Regression', 'Forward and Backpropagation', 'Activation functions (ReLU, Leaky ReLU, GELU)'],
      },
      {
        title: 'Course 2: Improving Deep Neural Networks',
        duration: '3 weeks',
        topics: ['L2 Regularization & Dropout', 'Batch Normalization', 'Adam, RMSprop, Momentum Optimizers'],
      },
      {
        title: 'Course 4: Convolutional Neural Networks (CNNs)',
        duration: '4 weeks',
        topics: ['Strided Convolutions & Padding', 'ResNet skip connections & vanishing gradients', 'YOLO object detection algorithm'],
      },
      {
        title: 'Course 5: Sequence Models & Transformers',
        duration: '4 weeks',
        topics: ['GRU and LSTM gates', 'Self-Attention mechanism', 'Transformer Multi-Head Attention equations'],
      },
    ],
    prerequisites: ['Python 3 programming', 'Basic Linear Algebra (matrix multiplication, eigenvectors)', 'Introductory Calculus (partial derivatives)'],
    skillsLearned: ['PyTorch / TensorFlow', 'Transformer Architectures', 'CNN Computer Vision', 'Hyperparameter Tuning', 'Model Deployment'],
    enrollmentUrl: 'https://www.coursera.org/specializations/deep-learning',
    estimatedStreamingDataMB: 4200,
    compressedPdfSizeKB: 128,
    compressedAudioSizeMB: 6.8,
    audioDurationMinutes: 20,
    compressedAudioNarrative: `Welcome to the JanConnect audio study guide for the Deep Learning Specialization by Andrew Ng. This condensed lecture capsule focuses on the mathematical heart of deep neural networks.

First, backpropagation derivation. Consider a single layer l with weight matrix W and bias vector b. The pre-activation Z equals W times A from the previous layer plus b. The activation A equals g of Z. By the multivariate chain rule, the error gradient dZ equals dA elementwise multiplied by the derivative of the activation function g prime of Z. The weight gradient dW equals one over m times dZ multiplied by the transpose of A previous.

Second, optimization algorithms. While standard gradient descent updates weights using W minus alpha times dW, Adam optimizer combines two ideas: Momentum, which keeps an exponentially decaying average of past gradients, and RMSprop, which divides the gradient by the root of the exponentially decaying average of squared gradients. Adam applies bias correction to both moments, preventing aggressive oscillation and enabling fast convergence in deep networks.

Third, residual networks. As networks grow deeper, gradients shrink exponentially due to repeated multiplications of weights smaller than one, known as the vanishing gradient problem. ResNets solve this by introducing identity skip connections, where the layer computes F of x plus x. Even if F of x degrades toward zero during training, the gradient can flow directly through the identity shortcut.

Study these derivations to master deep learning without streaming gigabytes of video.`,
    condensedNotesText: `# Deep Learning Specialization — Mathematical Handout
*Course: B.Tech CSE / AI & ML | Syllabus Alignment: 96%*
*Instructor: Prof. Andrew Ng (DeepLearning.AI / Stanford)*

---

### 1. Vectorized Neural Network Computations
For a batch of $m$ examples with input matrix $X \\in \\mathbb{R}^{n_x \\times m}$:
$$Z^{[1]} = W^{[1]} X + b^{[1]}$$
$$A^{[1]} = g^{[1]}(Z^{[1]})$$
$$Z^{[2]} = W^{[2]} A^{[1]} + b^{[2]}$$
$$\\hat{Y} = A^{[2]} = \\sigma(Z^{[2]})$$

### 2. Backpropagation Calculus Equations
* Output layer error: $dZ^{[2]} = A^{[2]} - Y$
* Weight gradient: $dW^{[2]} = \\frac{1}{m} dZ^{[2]} (A^{[1]})^T$
* Bias gradient: $db^{[2]} = \\frac{1}{m} \\sum_{i=1}^m dZ^{[2](i)}$
* Hidden layer error: $dZ^{[1]} = (W^{[2]})^T dZ^{[2]} \\odot {g^{[1]}}'(Z^{[1]})$

### 3. Adam Optimizer (Adaptive Moment Estimation)
$$\\begin{aligned}
v_{dW} &= \\beta_1 v_{dW} + (1 - \\beta_1) dW \\\\
s_{dW} &= \\beta_2 s_{dW} + (1 - \\beta_2) dW^2 \\\\
v_{dW}^{\\text{corrected}} &= \\frac{v_{dW}}{1 - \\beta_1^t}, \\quad s_{dW}^{\\text{corrected}} = \\frac{s_{dW}}{1 - \\beta_2^t} \\\\
W &:= W - \\frac{\\alpha}{\\sqrt{s_{dW}^{\\text{corrected}}} + \\epsilon} v_{dW}^{\\text{corrected}}
\\end{aligned}$$
*Standard Hyperparameters*: $\\alpha = 0.001, \\beta_1 = 0.9, \\beta_2 = 0.999, \\epsilon = 10^{-8}$.

### 4. Self-Attention Scaled Dot-Product Formulation
$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{Q K^T}{\\sqrt{d_k}}\\right) V$$
where $Q = X W_Q$, $K = X W_K$, $V = X W_V$, and $d_k$ is the projection key dimension.
`,
  },
  {
    id: 'cat_cs_03',
    courseId: 'cs',
    title: "CS50's Introduction to Computer Science",
    provider: 'Harvard Online',
    instructor: 'Prof. David J. Malan',
    institution: 'Harvard University',
    isFree: true,
    priceDisplay: '100% Free / Open Access',
    rating: 4.95,
    reviewCount: 98000,
    enrolledStudents: 3200000,
    level: 'Beginner',
    durationWeeks: 10,
    weeklyEffortHours: 6,
    certificateOffered: true,
    syllabusAlignmentPercentage: 94,
    description: 'An intellectual enterprise in the art of programming and computational thinking. Explores C, pointers, memory allocation, algorithms, Python, SQL, and web foundations.',
    modules: [
      {
        title: 'Weeks 0–2: Computational Thinking, C & Arrays',
        duration: '6 hours',
        topics: ['Scratch logic', 'C data types & binary representation', 'Linear vs Binary Search', 'Bubble & Insertion Sort'],
      },
      {
        title: 'Weeks 3–4: Algorithms & Memory (Pointers, Heap, Stack)',
        duration: '8 hours',
        topics: ['Merge Sort Big-O analysis', 'Pointer arithmetic & dereferencing', 'Dynamic memory allocation with malloc and free', 'Valgrind memory leak debugging'],
      },
      {
        title: 'Weeks 5–7: Data Structures & Python',
        duration: '7 hours',
        topics: ['Singly and Doubly Linked Lists', 'Hash Tables and Collision Resolution', 'Python syntactic sugar and object models'],
      },
      {
        title: 'Weeks 8–10: SQL & Web Foundations',
        duration: '6 hours',
        topics: ['Relational schemas & joins', 'HTML/CSS/JS frontend', 'Flask backend APIs'],
      },
    ],
    prerequisites: ['No prior programming experience required'],
    skillsLearned: ['C Programming', 'Pointers & Dynamic Memory', 'Data Structures', 'Python & SQL', 'Debugging & Optimization'],
    enrollmentUrl: 'https://cs50.harvard.edu/x/',
    estimatedStreamingDataMB: 3600,
    compressedPdfSizeKB: 84,
    compressedAudioSizeMB: 4.8,
    audioDurationMinutes: 15,
    compressedAudioNarrative: `This is Harvard CS50 condensed into pure low-bandwidth audio by JanConnect.

Let us focus on the most critical concept that tests college engineering students: memory architecture in C. The virtual address space of a C program is divided into three key segments: Code and Data at the bottom, the Heap above that which grows upward via malloc, and the Stack at the very top which grows downward with function call frames.

A pointer is simply a 64-bit integer storing a memory address. When you write int star ptr equals malloc of sizeof int times ten, you allocate forty bytes on the heap and store the starting address in ptr on the stack. Always remember the Golden Rule of C: for every malloc, call free to prevent memory leaks. Use valgrind in your terminal to verify zero bytes leaked.`,
    condensedNotesText: `# CS50: Computer Science & Memory Architecture
*Course: Foundational Computing | Harvard University*
*Instructor: Prof. David J. Malan*

### 1. The C Virtual Memory Hierarchy
\`\`\`
+------------------------------------+ High Memory (0x7FFFFFFFFFFF)
| Stack (Local variables, frames)    |   | Grows downward
|           \\/                       |   v
|                                    |
|           /\\                       |   ^
| Heap (malloc(), free())            |   | Grows upward
+------------------------------------+
| BSS / Data Segment (Globals)       |
+------------------------------------+
| Text / Code Segment (Machine code) |
+------------------------------------+ Low Memory (0x000000000000)
\`\`\`

### 2. Pointers & Dynamic Allocation Cheat Sheet
\`\`\`c
// Allocate an array of 5 integers
int *arr = (int *)malloc(5 * sizeof(int));
if (arr == NULL) {
    return 1; // Out of memory
}

// Populate and traverse via pointer arithmetic
for (int i = 0; i < 5; i++) {
    *(arr + i) = (i + 1) * 10; // Equivalent to arr[i]
}

// Free memory to eliminate heap leak
free(arr);
arr = NULL; // Prevent dangling pointer dereference
\`\`\`
`,
  },
  {
    id: 'cat_cs_04',
    courseId: 'cs',
    title: 'Distributed Systems & Cloud Computing Masterclass',
    provider: 'Udemy',
    instructor: 'Stephane Maarek',
    institution: 'Cloud System Architecture Academy',
    isFree: false,
    priceDisplay: '₹549 (Student 82% Off)',
    originalPrice: '₹3,499',
    rating: 4.8,
    reviewCount: 28900,
    enrolledStudents: 142000,
    level: 'Advanced',
    durationWeeks: 8,
    weeklyEffortHours: 4,
    certificateOffered: true,
    syllabusAlignmentPercentage: 95,
    description: 'High-concurrency distributed consensus, Raft leader election, CAP Theorem, microservice resilience, Apache Kafka event streaming, and horizontal database sharding.',
    modules: [
      {
        title: 'Module 1: CAP Theorem & Consistency Models',
        duration: '3 hours',
        topics: ['Consistency vs Availability trade-offs', 'Linearizability vs Eventual Consistency', 'Vector Clocks and Lamport Timestamps'],
      },
      {
        title: 'Module 2: Consensus Protocols (Paxos & Raft)',
        duration: '4 hours',
        topics: ['Raft Term counter & Leader Heartbeats', 'Log replication & committed entries', 'Split-brain quorum handling'],
      },
      {
        title: 'Module 3: Distributed Messaging & Sharding',
        duration: '4.5 hours',
        topics: ['Consistent Hashing ring & virtual nodes', 'Kafka partition offsets & consumer groups', 'Two-Phase Commit (2PC) vs SAGA pattern'],
      },
    ],
    prerequisites: ['Operating Systems (Threads, Sockets)', 'Database Management Systems (ACID transactions)'],
    skillsLearned: ['Raft Protocol', 'Consistent Hashing', 'Microservices', 'Kafka Event Streaming', 'High-Availability System Design'],
    enrollmentUrl: 'https://www.udemy.com/course/distributed-systems-cloud',
    estimatedStreamingDataMB: 2600,
    compressedPdfSizeKB: 92,
    compressedAudioSizeMB: 5.6,
    audioDurationMinutes: 17,
    compressedAudioNarrative: `This is the JanConnect audio synthesis for Distributed Systems and Cloud Computing.

The foundational principle of modern distributed databases is the CAP Theorem formulated by Eric Brewer. In any asynchronous network where partitions P can occur, a distributed data store can guarantee at most Consistency C or Availability A, but not both simultaneously. CP systems like Google Spanner prioritize linearizable consistency by rejecting requests if quorums cannot agree. AP systems like Amazon Dynamo prioritize 100% availability by accepting writes locally and resolving conflicts eventually.

To distribute data keys across multiple cache servers without massive rehashing when a node fails, we use Consistent Hashing. Nodes and keys are mapped onto a circle from 0 to 2 to the 32 minus 1 using a cryptographic hash function. Each key belongs to the first node encountered clockwise. When a node is added or removed, only k over n keys must be relocated. Virtual nodes are added to ensure uniform distribution across machines.`,
    condensedNotesText: `# Distributed Systems & Cloud Architecture
*Course: Advanced Distributed Computing | Syllabus Alignment: 95%*

### 1. CAP Theorem Breakdown
* **Consistency (C)**: Every read receives the most recent write or an error.
* **Availability (A)**: Every non-failing node returns a non-error response, without guarantee of latest write.
* **Partition Tolerance (P)**: System continues operating despite arbitrary dropped or delayed network packets.

### 2. Raft Consensus Algorithm Rules
1. **Leader Election**:
   * Nodes exist in one of three states: *Follower*, *Candidate*, or *Leader*.
   * If a follower hears no heartbeat within randomized election timeout ($150\\text{ms} - 300\\text{ms}$), it increments term and transitions to Candidate.
   * A candidate wins the election if it receives votes from a strict majority ($> N/2$) of nodes.
2. **Log Replication**:
   * Leader receives client command, appends to log, and broadcasts \`AppendEntries\` RPC.
   * Once entry is replicated on majority of servers, entry is committed and leader applies to state machine.
`,
  },

  // ==========================================
  // ELECTRONICS & COMMUNICATION (ece)
  // ==========================================
  {
    id: 'cat_ece_01',
    courseId: 'ece',
    title: 'Digital VLSI SoC Design & Verilog RTL',
    provider: 'NPTEL / SWAYAM',
    instructor: 'Prof. S. Srinivasan',
    institution: 'IIT Madras',
    isFree: true,
    priceDisplay: '100% Free / Govt. SWAYAM',
    rating: 4.85,
    reviewCount: 19800,
    enrolledStudents: 62000,
    level: 'Advanced',
    durationWeeks: 12,
    weeklyEffortHours: 4,
    certificateOffered: true,
    syllabusAlignmentPercentage: 97,
    description: 'CMOS transistor physics, logic gate propagation delay, static timing analysis (setup/hold slack), Verilog RTL synthesis, and FPGA architecture.',
    modules: [
      {
        title: 'Module 1: CMOS Inverter Physics & Dynamic Power',
        duration: '3.5 hours',
        topics: ['NMOS/PMOS drain current equations', 'Switching threshold voltage $V_{th}$', 'Dynamic power dissipation $P = C V^2 f$'],
      },
      {
        title: 'Module 2: Static Timing Analysis (STA)',
        duration: '4 hours',
        topics: ['Setup time $T_{setup}$ constraint', 'Hold time $T_{hold}$ constraint', 'Clock jitter and skew calculation'],
      },
      {
        title: 'Module 3: RTL Modeling with Verilog',
        duration: '4.5 hours',
        topics: ['Blocking vs Non-blocking assignments', 'Finite State Machine (FSM) Mealy & Moore', 'Synthesis warnings and latch prevention'],
      },
    ],
    prerequisites: ['Digital Logic Design (Boolean algebra, flip-flops, K-maps)', 'Basic Network Analysis'],
    skillsLearned: ['Verilog HDL', 'CMOS VLSI', 'Static Timing Analysis (STA)', 'FPGA Synthesis', 'VLSI Physical Design'],
    enrollmentUrl: 'https://nptel.ac.in/courses/108106069',
    estimatedStreamingDataMB: 2700,
    compressedPdfSizeKB: 98,
    compressedAudioSizeMB: 5.4,
    audioDurationMinutes: 16,
    compressedAudioNarrative: `This is the JanConnect audio synthesis for Digital VLSI SoC Design from IIT Madras.

In digital CMOS design, Static Timing Analysis or STA is the single most tested topic in engineering exams and semiconductor placements. Consider two flip-flops connected by a combinational logic path with delay T comb. The clock arrives at the destination flip-flop with skew T skew.

The Setup Time constraint dictates that data must stabilize before the next rising edge: T clock plus T skew must be strictly greater than or equal to T propagation delay of flip-flop 1, plus T combinational max, plus T setup. If violated, setup slack is negative, which means your processor cannot run at the target clock frequency and must be downclocked.

The Hold Time constraint ensures data does not overwrite the current value before it is captured: T propagation delay min plus T combinational min must be strictly greater than or equal to T hold plus T skew. Unlike setup violations, hold time violations CANNOT be fixed by slowing the clock frequency—they cause physical silicon failure unless delay buffers are inserted into the data path.

Remember these two equations for your VLSI exams.`,
    condensedNotesText: `# Digital VLSI & Static Timing Analysis (STA) Handout
*Course: B.Tech ECE | IIT Madras NPTEL | Syllabus Alignment: 97%*

### 1. Static Timing Analysis (STA) Fundamental Equations
#### A. Setup Time Condition (Max Path Delay)
$$T_{\\text{clk}} + T_{\\text{skew}} \\ge T_{cq,\\max} + T_{\\text{comb},\\max} + T_{\\text{setup}}$$
$$\\text{Setup Slack} = (T_{\\text{clk}} + T_{\\text{skew}}) - (T_{cq,\\max} + T_{\\text{comb},\\max} + T_{\\text{setup}})$$
*Condition for valid timing*: $\\text{Setup Slack} \\ge 0$.

#### B. Hold Time Condition (Min Path Delay)
$$T_{cq,\\min} + T_{\\text{comb},\\min} \\ge T_{\\text{hold}} + T_{\\text{skew}}$$
$$\\text{Hold Slack} = (T_{cq,\\min} + T_{\\text{comb},\\min}) - (T_{\\text{hold}} + T_{\\text{skew}})$$
*Critical Note*: Hold slack is **independent of clock period $T_{\\text{clk}}$**.

### 2. CMOS Inverter Dynamic & Short-Circuit Power
$$P_{\\text{total}} = P_{\\text{dynamic}} + P_{\\text{short-circuit}} + P_{\\text{leakage}}$$
$$P_{\\text{dynamic}} = \\alpha_{0 \\to 1} \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{\\text{clk}}$$
where $\\alpha_{0 \\to 1}$ is the switching activity factor, $C_L$ is load capacitance.
`,
  },
  {
    id: 'cat_ece_02',
    courseId: 'ece',
    title: 'Embedded Systems & ARM Cortex-M Microcontrollers',
    provider: 'edX',
    instructor: 'Prof. Jonathan Valvano',
    institution: 'University of Texas at Austin',
    isFree: true,
    priceDisplay: '100% Free / edX Open Audit',
    rating: 4.9,
    reviewCount: 31000,
    enrolledStudents: 185000,
    level: 'Intermediate',
    durationWeeks: 10,
    weeklyEffortHours: 5,
    certificateOffered: true,
    syllabusAlignmentPercentage: 95,
    description: 'Hardware-software co-design using ARM Cortex-M4, GPIO registers, interrupt service routines (NVIC), timers, analog-to-digital converters (ADC), and I2C/SPI protocols.',
    modules: [
      {
        title: 'Module 1: Memory-Mapped I/O & Bit-Banging',
        duration: '4 hours',
        topics: ['Base addresses and peripheral registers', 'Bit-banding and masking operations', 'Direction register and pull-up/down resistors'],
      },
      {
        title: 'Module 2: Nested Vectored Interrupt Controller (NVIC)',
        duration: '4 hours',
        topics: ['Interrupt latency and context saving', 'SysTick periodic timer interrupts', 'Priority arbitration and tail-chaining'],
      },
      {
        title: 'Module 3: Serial Communication Protocols (UART, SPI, I2C)',
        duration: '4.5 hours',
        topics: ['Baud rate calculation and parity checks', 'SPI full-duplex master-slave shift registers', 'I2C open-drain SDA/SCL pull-up physics'],
      },
    ],
    prerequisites: ['C Programming (bitwise operators, pointers, volatile keyword)', 'Basic Circuit Theory'],
    skillsLearned: ['ARM Cortex-M4', 'Embedded C', 'Hardware Interrupts', 'I2C/SPI Bus Protocols', 'ADC Sensor Interfacing'],
    enrollmentUrl: 'https://www.edx.org/learn/embedded-systems',
    estimatedStreamingDataMB: 2900,
    compressedPdfSizeKB: 88,
    compressedAudioSizeMB: 5.1,
    audioDurationMinutes: 15,
    compressedAudioNarrative: `This is the JanConnect embedded systems audio guide for ARM Cortex-M microcontrollers.

In embedded systems programming, the most critical keyword is volatile. When a hardware peripheral register changes asynchronously or when a variable is modified inside an Interrupt Service Routine, you must declare it with the volatile qualifier. This tells the C compiler optimizer never to cache the value inside a CPU register, but to fetch it directly from physical memory on every access.

For serial buses: UART is asynchronous and requires matched baud rates and stop bits. SPI is synchronous and uses four lines: MOSI, MISO, SCK, and Chip Select, allowing high-speed full-duplex data transfers up to 50 MHz. I2C is synchronous and uses only two lines: Serial Data SDA and Serial Clock SCL. Both I2C lines are open-drain and require external pull-up resistors to VDD.`,
    condensedNotesText: `# Embedded Systems & ARM Cortex-M Hardware
*Course: B.Tech ECE / Embedded IoT | UT Austin*

### 1. Serial Protocol Comparison Table
| Protocol | Type | Clock Line | Wire Count | Max Typical Speed | Duplex |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UART** | Asynchronous | No | 2 (TX, RX) | Up to 115.2 kbps | Full Duplex |
| **SPI** | Synchronous | Yes (SCK) | 4 (MOSI, MISO, SCK, CS) | 10 to 50 Mbps | Full Duplex |
| **I2C** | Synchronous | Yes (SCL) | 2 (SDA, SCL open-drain) | 100k, 400k, 3.4M | Half Duplex |

### 2. The Volatile Qualifier in Embedded C
\`\`\`c
// Memory-mapped hardware status register
#define UART0_FR_R (*((volatile unsigned long *)0x4000C018))

// Spin-wait until transmitter is not busy
void UART0_Write(char data) {
    while ((UART0_FR_R & 0x0020) != 0); // TXFF flag
    UART0_DR_R = data;
}
\`\`\`
`,
  },
  {
    id: 'cat_ece_03',
    courseId: 'ece',
    title: 'CMOS Analog & RF Integrated Circuit Design',
    provider: 'Coursera',
    instructor: 'Prof. Boris Murmann',
    institution: 'Stanford Online',
    isFree: false,
    priceDisplay: '₹3,200 / mo (Financial Aid Available)',
    originalPrice: '₹5,800 / mo',
    rating: 4.88,
    reviewCount: 12400,
    enrolledStudents: 38000,
    level: 'Advanced',
    durationWeeks: 12,
    weeklyEffortHours: 5,
    certificateOffered: true,
    syllabusAlignmentPercentage: 94,
    description: 'Transconductance-to-current ratio (gm/Id) design methodology, operational transconductance amplifiers (OTA), noise analysis, Bode plot phase margin, and frequency compensation.',
    modules: [
      {
        title: 'Module 1: Small-Signal Modeling & gm/Id Methodology',
        duration: '4 hours',
        topics: ['Transconductance $g_m$ and output resistance $r_o$', 'Intrinsic gain $g_m r_o$ limits in nanometer nodes', 'Inversion coefficient and transit frequency $f_T$'],
      },
      {
        title: 'Module 2: Two-Stage Miller OTA & Frequency Compensation',
        duration: '4.5 hours',
        topics: ['Pole splitting with Miller capacitor $C_c$', 'Right-half-plane (RHP) zero elimination', 'Phase margin $\\ge 60^\\circ$ criterion'],
      },
      {
        title: 'Module 3: Low-Noise Amplifiers & Bandgap References',
        duration: '4 hours',
        topics: ['Thermal and flicker (1/f) noise in MOSFETs', 'Brokaw bandgap voltage reference', 'Common-mode rejection ratio (CMRR)'],
      },
    ],
    prerequisites: ['Analog Circuit Analysis', 'Signals and Systems (Laplace Transforms, Bode plots)'],
    skillsLearned: ['Analog CMOS Design', 'gm/Id Methodology', 'OTA Frequency Compensation', 'Cadence Virtuoso Simulation', 'Noise Optimization'],
    enrollmentUrl: 'https://www.coursera.org/learn/analog-ic-design',
    estimatedStreamingDataMB: 3100,
    compressedPdfSizeKB: 104,
    compressedAudioSizeMB: 5.8,
    audioDurationMinutes: 18,
    compressedAudioNarrative: `This is the JanConnect audio synthesis for CMOS Analog IC Design from Stanford Online.

In two-stage operational amplifiers, maintaining stability in feedback requires careful pole splitting. The uncompensated amplifier has two closely spaced high-impedance poles that introduce 180 degrees of phase shift, leading to oscillation. By inserting a Miller compensation capacitor Cc across the second stage, the dominant pole moves to a lower frequency while the second pole is pushed to a higher frequency.

However, the Miller capacitor also introduces an undesirable Right-Half-Plane zero at frequency equal to gm of the second stage divided by Cc. This zero adds 90 degrees of negative phase lag while increasing gain, severely degrading phase margin. To eliminate this RHP zero, we insert a nulling resistor Rz in series with Cc, setting Rz equal to 1 over gm2.`,
    condensedNotesText: `# Analog CMOS & Two-Stage OTA Design Handout
*Course: B.Tech ECE | Stanford Online*

### 1. Small-Signal Equations for MOSFET
$$g_m = \\frac{\\partial I_D}{\\partial V_{GS}} = \\sqrt{2 \\mu C_{ox} \\frac{W}{L} I_D} = \\frac{2 I_D}{V_{GS} - V_{TH}}$$
$$r_o = \\frac{1}{\\lambda I_D} = \\frac{V_A}{I_D}$$
*Intrinsic Voltage Gain*: $A_v = -g_m r_o$.

### 2. Miller Pole-Splitting & Phase Margin
$$\\omega_{p1} \\approx \\frac{1}{g_{m2} R_1 R_2 C_c}, \\quad \\omega_{p2} \\approx \\frac{g_{m2} C_c}{C_1 C_2 + C_c(C_1 + C_2)}$$
$$\\omega_z = +\\frac{g_{m2}}{C_c} \\quad (\\text{RHP Zero})$$
*Nulling Resistor Condition*: Set $R_z = \\frac{1}{g_{m2}}$ to shift the zero to infinity.
`,
  },

  // ==========================================
  // MECHANICAL & MECHATRONICS (mech)
  // ==========================================
  {
    id: 'cat_mech_01',
    courseId: 'mech',
    title: 'Computational Fluid Dynamics (CFD) & Heat Transfer',
    provider: 'NPTEL / SWAYAM',
    instructor: 'Prof. S.V. Patankar & IIT Bombay Faculty',
    institution: 'IIT Bombay',
    isFree: true,
    priceDisplay: '100% Free / Govt. SWAYAM',
    rating: 4.88,
    reviewCount: 16400,
    enrolledStudents: 54000,
    level: 'Advanced',
    durationWeeks: 12,
    weeklyEffortHours: 4,
    certificateOffered: true,
    syllabusAlignmentPercentage: 96,
    description: 'Navier-Stokes governing equations, finite volume method (FVM), SIMPLE algorithm for pressure-velocity coupling, turbulence modeling (k-epsilon, k-omega), and boundary layer physics.',
    modules: [
      {
        title: 'Module 1: Navier-Stokes Differential Transport Equations',
        duration: '4 hours',
        topics: ['Conservation of mass (continuity equation)', 'Momentum conservation & stress tensor', 'Energy equation and viscous dissipation'],
      },
      {
        title: 'Module 2: Finite Volume Discretization (FVM)',
        duration: '4.5 hours',
        topics: ['Central difference vs Upwind schemes', 'False diffusion and Peclet number criterion', 'Collocated vs Staggered grid arrangements'],
      },
      {
        title: 'Module 3: Pressure-Velocity Coupling (SIMPLE Algorithm)',
        duration: '4 hours',
        topics: ['Pressure correction equation derivation', 'Under-relaxation factors for velocity and pressure', 'Convergence criteria and residuals'],
      },
    ],
    prerequisites: ['Fluid Mechanics', 'Engineering Thermodynamics', 'Partial Differential Equations'],
    skillsLearned: ['Navier-Stokes Equations', 'Finite Volume Method', 'SIMPLE Algorithm', 'ANSYS Fluent Modeling', 'Turbulence Analysis'],
    enrollmentUrl: 'https://nptel.ac.in/courses/112101001',
    estimatedStreamingDataMB: 2800,
    compressedPdfSizeKB: 102,
    compressedAudioSizeMB: 5.5,
    audioDurationMinutes: 17,
    compressedAudioNarrative: `This is the JanConnect audio synthesis for Computational Fluid Dynamics from IIT Bombay.

In incompressible fluid flow, the continuity equation does not contain pressure directly, while the momentum equations contain the pressure gradient. This presents the fundamental pressure-velocity coupling problem in CFD.

The Semi-Implicit Method for Pressure-Linked Equations, or SIMPLE algorithm developed by Professor Patankar, solves this through a four-step predictor-corrector sequence:
First, guess an initial pressure field p star.
Second, solve the discretized momentum equations to obtain intermediate velocities u star and v star.
Third, substitute these velocities into the continuity equation to formulate the pressure correction equation.
Fourth, update the pressure and velocity fields using under-relaxation factors alpha p and alpha u to ensure numerical stability.

Memorize this algorithm sequence for your semester CFD exam.`,
    condensedNotesText: `# Computational Fluid Dynamics (CFD) Handout
*Course: B.Tech MECH | IIT Bombay NPTEL | Alignment: 96%*

### 1. Incompressible Navier-Stokes Equations
$$\\nabla \\cdot \\mathbf{u} = 0 \\quad (\\text{Continuity})$$
$$\\rho \\left( \\frac{\\partial \\mathbf{u}}{\\partial t} + (\\mathbf{u} \\cdot \\nabla)\\mathbf{u} \\right) = -\\nabla p + \\mu \\nabla^2 \\mathbf{u} + \\rho \\mathbf{g} \\quad (\\text{Momentum})$$

### 2. The SIMPLE Algorithm Steps
1. Guess pressure field $p^*$.
2. Solve discretized momentum equations for starred velocities $u^*, v^*, w^*$.
3. Solve pressure-correction equation:
   $$a_P p'_P = \\sum a_{nb} p'_{nb} + b$$
   where $b$ is the mass imbalance divergence.
4. Correct pressure and velocity:
   $$p = p^* + \\alpha_p p', \\quad u = u^* + d_e(p'_P - p'_E)$$
5. Iterate until continuity residual $\|b\| < 10^{-5}$.
`,
  },
  {
    id: 'cat_mech_02',
    courseId: 'mech',
    title: 'ANSYS Mechanical FEA & Structural Simulation Masterclass',
    provider: 'Udemy',
    instructor: 'Engineering Simulation Institute',
    institution: 'ANSYS Certified Academic Partner',
    isFree: false,
    priceDisplay: '₹799 (Student 78% Off)',
    originalPrice: '₹3,499',
    rating: 4.82,
    reviewCount: 22100,
    enrolledStudents: 91000,
    level: 'Intermediate',
    durationWeeks: 8,
    weeklyEffortHours: 4,
    certificateOffered: true,
    syllabusAlignmentPercentage: 95,
    description: 'Von Mises yield criterion, 3D stress tensors, static structural analysis, modal vibration frequencies, mesh convergence studies, and fatigue life estimation.',
    modules: [
      {
        title: 'Module 1: Elasticity Theory & Von Mises Yield Criteria',
        duration: '3.5 hours',
        topics: ['Stress and strain tensors', 'Principal stresses $\\sigma_1, \\sigma_2, \\sigma_3$', 'Equivalent Von Mises stress $\\sigma_v$ derivation'],
      },
      {
        title: 'Module 2: Meshing Techniques & Singularity Handling',
        duration: '4 hours',
        topics: ['Hexahedral vs Tetrahedral elements', 'Aspect ratio and Jacobian quality metrics', 'Stress singularities at re-entrant corners'],
      },
      {
        title: 'Module 3: Modal & Fatigue Life Analysis',
        duration: '3.5 hours',
        topics: ['Eigenvalue problem $[K] - \\omega^2 [M] = 0$', 'Resonance frequencies and mode shapes', 'Wöhler S-N curve and Goodman mean-stress correction'],
      },
    ],
    prerequisites: ['Strength of Materials', 'Matrix Algebra'],
    skillsLearned: ['ANSYS Workbench', 'Finite Element Analysis (FEA)', 'Von Mises Yield Criteria', 'Modal Analysis', 'Fatigue Life Estimation'],
    enrollmentUrl: 'https://www.udemy.com/course/ansys-mechanical-fea',
    estimatedStreamingDataMB: 2500,
    compressedPdfSizeKB: 90,
    compressedAudioSizeMB: 5.0,
    audioDurationMinutes: 15,
    compressedAudioNarrative: `This is the JanConnect mechanical engineering audio synthesis for Finite Element Analysis and ANSYS simulation.

For ductile metals like steel and aluminum, yielding occurs when the distortion energy per unit volume equals that at the yield point in simple uniaxial tension. This is the Von Mises yield criterion. The equivalent Von Mises stress sigma v is calculated as: one over square root of two times the square root of the sum of squared differences of principal stresses: sigma 1 minus sigma 2 squared, plus sigma 2 minus sigma 3 squared, plus sigma 3 minus sigma 1 squared.

When checking finite element simulations, beware of stress singularities. Sharp sharp corners with zero radius will mathematically show infinite stress as the mesh is refined. In reality, physical components have fillet radii that relieve stress concentrations. Always include realistic fillet geometry before evaluating factor of safety.`,
    condensedNotesText: `# Finite Element Analysis (FEA) & Von Mises Stress
*Course: B.Tech MECH | Structural Mechanics | Alignment: 95%*

### 1. Von Mises Equivalent Stress Equation
$$\\sigma_v = \\sqrt{\\frac{(\\sigma_1 - \\sigma_2)^2 + (\\sigma_2 - \\sigma_3)^2 + (\\sigma_3 - \\sigma_1)^2}{2}}$$
*Yield Condition*: Component yields when $\\sigma_v \\ge S_y$ (Material Yield Strength).
*Factor of Safety (FoS)*: $\\text{FoS} = \\frac{S_y}{\\sigma_v} \\ge 1.5$.

### 2. Modal Vibration Eigenvalue Formulation
$$\\left( [K] - \\omega_i^2 [M] \\right) \\{\\phi_i\\} = \\{0\\}$$
where $[K]$ is the structural stiffness matrix, $[M]$ is the mass matrix, $\\omega_i$ is natural frequency in rad/s, and $\\{\\phi_i\\}$ is the $i$-th mode shape.
`,
  },

  // ==========================================
  // BIOTECHNOLOGY & COMPUTATIONAL BIOLOGY (biotech)
  // ==========================================
  {
    id: 'cat_biotech_01',
    courseId: 'biotech',
    title: 'Genetic Engineering & CRISPR-Cas9 Technology',
    provider: 'NPTEL / SWAYAM',
    instructor: 'Prof. L. Sahoo & IIT Guwahati Faculty',
    institution: 'IIT Guwahati',
    isFree: true,
    priceDisplay: '100% Free / Govt. SWAYAM',
    rating: 4.92,
    reviewCount: 14200,
    enrolledStudents: 42000,
    level: 'Advanced',
    durationWeeks: 12,
    weeklyEffortHours: 4,
    certificateOffered: true,
    syllabusAlignmentPercentage: 99,
    description: 'Restriction enzymes, recombinant plasmid construction, CRISPR-Cas9 mechanism, single-guide RNA design, PAM sequence recognition, HDR and NHEJ repair pathways.',
    modules: [
      {
        title: 'Module 1: Recombinant DNA & Molecular Cloning Vectors',
        duration: '4 hours',
        topics: ['Type II restriction endonucleases', 'pUC19 and pBR322 vector features', 'Blue-white screening with LacZ alpha-complementation'],
      },
      {
        title: 'Module 2: CRISPR-Cas9 Endonuclease Mechanism',
        duration: '4.5 hours',
        topics: ['Bacterial adaptive immune system', 'Protospacer Adjacent Motif (PAM 5-NGG-3)', 'RuvC and HNH catalytic nuclease domains'],
      },
      {
        title: 'Module 3: Double-Strand Break (DSB) Cellular Repair',
        duration: '3.5 hours',
        topics: ['Non-Homologous End Joining (NHEJ) insertions/deletions', 'Homology-Directed Repair (HDR) precision editing', 'Base editing and prime editing frontiers'],
      },
    ],
    prerequisites: ['Molecular Biology (DNA replication, transcription, translation)', 'General Biochemistry'],
    skillsLearned: ['CRISPR-Cas9 Editing', 'sgRNA Design', 'Molecular Cloning', 'PAM Recognition', 'HDR/NHEJ Pathways'],
    enrollmentUrl: 'https://nptel.ac.in/courses/102103045',
    estimatedStreamingDataMB: 2600,
    compressedPdfSizeKB: 94,
    compressedAudioSizeMB: 5.3,
    audioDurationMinutes: 16,
    compressedAudioNarrative: `This is the JanConnect biotechnology audio lecture for Genetic Engineering and CRISPR-Cas9 from IIT Guwahati.

CRISPR-Cas9 is an RNA-guided endonuclease derived from Streptococcus pyogenes. For the Cas9 protein to bind and cleave double-stranded DNA, two structural prerequisites must be met:
First, the target DNA must contain a Protospacer Adjacent Motif, or PAM sequence, which for Streptococcus pyogenes is 5-prime N-G-G 3-prime, located immediately downstream of the target protospacer.
Second, the twenty-nucleotide spacer region of the single-guide RNA must Watson-Crick base pair with the target strand.

Once bound, Cas9's two catalytic nuclease domains cleave the DNA: the HNH domain cuts the complementary strand three base pairs upstream of the PAM, and the RuvC domain cuts the non-complementary strand, creating a blunt double-strand break. The cell then repairs this break either via error-prone NHEJ, which knocks out the gene, or via precise Homology-Directed Repair HDR in the presence of a donor repair template.`,
    condensedNotesText: `# Genetic Engineering & CRISPR-Cas9 Handout
*Course: B.Tech Biotech | IIT Guwahati NPTEL | Alignment: 99%*

### 1. The CRISPR-Cas9 Cleavage Coordinates
* **PAM Requirement**: $5'-\\text{NGG}-3'$ on non-target strand.
* **Cleavage Site**: Exact blunt double-strand break $3\\text{ bp}$ upstream of the PAM sequence.
* **Domains**:
  * **HNH domain**: Cleaves the complementary strand (target strand).
  * **RuvC domain**: Cleaves the non-complementary strand.

### 2. Repair Outcomes Comparison
| Feature | Non-Homologous End Joining (NHEJ) | Homology-Directed Repair (HDR) |
| :--- | :--- | :--- |
| **Cell Cycle Stage**| Active throughout $G_1, S, G_2, M$ | Active predominantly in late $S / G_2$ phase |
| **Donor Template** | Not required | Requires exogenous homologous DNA template |
| **Outcome** | Random Indels (Insertions/Deletions) $\\to$ Gene Knockout | Precise nucleotide sequence replacement |
| **Fidelity** | Low / Error-prone | High / Error-free |
`,
  },
  {
    id: 'cat_biotech_02',
    courseId: 'biotech',
    title: 'Bioprocess Engineering & Fermentation Technology',
    provider: 'Coursera',
    instructor: 'Wageningen Biotechnology Faculty',
    institution: 'Wageningen University',
    isFree: false,
    priceDisplay: '₹2,600 / mo (Financial Aid Available)',
    originalPrice: '₹4,999 / mo',
    rating: 4.86,
    reviewCount: 9400,
    enrolledStudents: 31000,
    level: 'Intermediate',
    durationWeeks: 10,
    weeklyEffortHours: 4,
    certificateOffered: true,
    syllabusAlignmentPercentage: 97,
    description: 'Monod microbial growth kinetics, bioreactor scale-up, oxygen volumetric mass transfer coefficient (kLa), batch vs fed-batch vs chemostat operations, and downstream ultrafiltration.',
    modules: [
      {
        title: 'Module 1: Monod Kinetics & Microbial Growth',
        duration: '3.5 hours',
        topics: ['Specific growth rate $\\mu$', 'Monod constant $K_s$ and substrate affinity', 'Yield coefficients $Y_{X/S}$ and maintenance coefficient $m$'],
      },
      {
        title: 'Module 2: Bioreactor Aeration & kLa Mass Transfer',
        duration: '4 hours',
        topics: ['Oxygen transfer rate (OTR) vs Oxygen uptake rate (OUR)', 'Dynamic gassing-out method for $k_L a$', 'Impeller power number and Reynolds mixing'],
      },
      {
        title: 'Module 3: Chemostat Steady-State & Washout',
        duration: '3.5 hours',
        topics: ['Dilution rate $D = F/V$', 'Substrate and biomass steady-state profiles', 'Critical washout dilution rate $D_{crit}$ derivation'],
      },
    ],
    prerequisites: ['Microbiology', 'Chemical Reaction Kinetics'],
    skillsLearned: ['Monod Growth Kinetics', 'Bioreactor Design', 'kLa Aeration Transfer', 'Downstream Processing', 'Fed-Batch Optimization'],
    enrollmentUrl: 'https://www.coursera.org/learn/bioprocess-engineering',
    estimatedStreamingDataMB: 2700,
    compressedPdfSizeKB: 92,
    compressedAudioSizeMB: 5.2,
    audioDurationMinutes: 16,
    compressedAudioNarrative: `This is the JanConnect audio synthesis for Bioprocess Engineering and Bioreactor Design.

In aerobic microbial fermentation, oxygen is sparingly soluble in water, making oxygen transfer the rate-limiting step in high-density cell cultures. The Oxygen Transfer Rate OTR is defined as kLa times the driving force: C star minus C L, where kLa is the volumetric mass transfer coefficient, C star is the saturation dissolved oxygen concentration, and C L is the actual dissolved oxygen in the broth.

In a continuous stirred tank bioreactor or chemostat operated at steady state with sterile feed, biomass balance reveals that the specific growth rate mu equals the dilution rate D, where D is volumetric flow rate F divided by reactor volume V. If you increase D above the critical washout dilution rate D crit, cells are washed out faster than they can reproduce, and biomass inside the reactor drops to zero.`,
    condensedNotesText: `# Bioprocess Engineering & Chemostat Kinetics
*Course: B.Tech Biotech | Wageningen Online | Alignment: 97%*

### 1. Monod Microbial Growth Kinetic Model
$$\\mu = \\mu_{\\max} \\frac{S}{K_s + S}$$
where $\\mu$ is specific growth rate ($\text{h}^{-1}$), $S$ is substrate concentration, and $K_s$ is substrate affinity constant.

### 2. Chemostat Steady-State Balance ($D = \\mu$)
At steady state ($dX/dt = 0$):
$$\\bar{S} = \\frac{K_s D}{\\mu_{\\max} - D}$$
$$\\bar{X} = Y_{X/S} (S_{in} - \\bar{S})$$
*Critical Washout Dilution Rate*: $D_{\\text{crit}} = \\mu_{\\max} \\frac{S_{in}}{K_s + S_{in}}$.
`,
  },

  // ==========================================
  // BUSINESS ADMINISTRATION & DATA (business)
  // ==========================================
  {
    id: 'cat_bus_01',
    courseId: 'business',
    title: 'Managerial Economics & Corporate Valuation',
    provider: 'NPTEL / SWAYAM',
    instructor: 'Prof. R. Srinivasan',
    institution: 'IIM Bangalore',
    isFree: true,
    priceDisplay: '100% Free / Govt. SWAYAM',
    rating: 4.89,
    reviewCount: 21500,
    enrolledStudents: 78000,
    level: 'Intermediate',
    durationWeeks: 12,
    weeklyEffortHours: 4,
    certificateOffered: true,
    syllabusAlignmentPercentage: 98,
    description: 'Discounted cash flow (DCF), Weighted Average Cost of Capital (WACC), Capital Asset Pricing Model (CAPM), financial statement sensitivity modeling, and mergers & acquisitions analysis.',
    modules: [
      {
        title: 'Module 1: Time Value of Money & Free Cash Flows (FCFF)',
        duration: '4 hours',
        topics: ['EBITDA to Free Cash Flow bridge', 'Net working capital and capital expenditures', 'Terminal value via Gordon Growth Model'],
      },
      {
        title: 'Module 2: Cost of Capital (CAPM & WACC)',
        duration: '4.5 hours',
        topics: ['Risk-free rate and Equity Risk Premium (ERP)', 'Levered vs Unlevered Beta (Hamada equation)', 'Debt tax shield and optimal capital structure'],
      },
      {
        title: 'Module 3: Valuation Multiples & M&A Analysis',
        duration: '3.5 hours',
        topics: ['EV/EBITDA vs Price-to-Earnings (P/E)', 'Accretion/Dilution analysis in mergers', 'Sensitivity tables and Monte Carlo simulation'],
      },
    ],
    prerequisites: ['Corporate Financial Accounting', 'Basic Microeconomics'],
    skillsLearned: ['DCF Financial Modeling', 'WACC Calculation', 'CAPM Equity Valuation', 'Mergers & Acquisitions', 'Corporate Strategy'],
    enrollmentUrl: 'https://nptel.ac.in/courses/110101005',
    estimatedStreamingDataMB: 2500,
    compressedPdfSizeKB: 86,
    compressedAudioSizeMB: 4.9,
    audioDurationMinutes: 15,
    compressedAudioNarrative: `This is the JanConnect business analytics audio lecture for Corporate Valuation and Managerial Economics from IIM Bangalore.

The gold standard for valuing any corporate asset is the Discounted Cash Flow or DCF method. First, calculate Free Cash Flow to the Firm, FCFF: take Operating Profit EBIT, multiply by 1 minus tax rate to get NOPAT, add back non-cash Depreciation and Amortization, subtract Capital Expenditures CapEx, and subtract changes in Net Working Capital.

Next, discount these projected cash flows by the Weighted Average Cost of Capital WACC. Cost of Equity is calculated via the Capital Asset Pricing Model CAPM: risk-free rate plus Beta times the market equity risk premium. Because interest expense on corporate debt is tax-deductible, Cost of Debt is multiplied by 1 minus corporate tax rate. Finally, calculate Terminal Value at the forecast horizon using Gordon's perpetual growth formula: final year FCFF times 1 plus g, divided by WACC minus g.`,
    condensedNotesText: `# Corporate Valuation & Managerial Economics Handout
*Course: BBA / MBA Tech | IIM Bangalore NPTEL | Alignment: 98%*

### 1. Free Cash Flow to Firm (FCFF) Formula
$$\\text{FCFF} = \\text{EBIT}(1 - t) + \\text{D\\&A} - \\Delta\\text{NWC} - \\text{CapEx}$$

### 2. Weighted Average Cost of Capital (WACC)
$$\\text{WACC} = \\left(\\frac{E}{V}\\right) r_e + \\left(\\frac{D}{V}\\right) r_d (1 - t)$$
*Cost of Equity (CAPM)*: $r_e = r_f + \\beta_L (r_m - r_f)$.
*Hamada Equation (Unlevered Beta)*: $\\beta_L = \\beta_U \\left[ 1 + (1 - t)\\frac{D}{E} \\right]$.

### 3. Terminal Value (Gordon Growth)
$$\\text{TV} = \\frac{\\text{FCFF}_{n} (1 + g)}{\\text{WACC} - g}$$
$$\\text{Enterprise Value (EV)} = \\sum_{t=1}^n \\frac{\\text{FCFF}_t}{(1 + \\text{WACC})^t} + \\frac{\\text{TV}}{(1 + \\text{WACC})^n}$$
`,
  },
  {
    id: 'cat_bus_02',
    courseId: 'business',
    title: 'Wharton Business & Financial Modeling Specialization',
    provider: 'Coursera',
    instructor: 'Wharton Finance Faculty',
    institution: 'University of Pennsylvania (Wharton)',
    isFree: false,
    priceDisplay: '₹3,499 / mo (Financial Aid Available)',
    originalPrice: '₹6,200 / mo',
    rating: 4.9,
    reviewCount: 38400,
    enrolledStudents: 165000,
    level: 'Intermediate',
    durationWeeks: 12,
    weeklyEffortHours: 5,
    certificateOffered: true,
    syllabusAlignmentPercentage: 96,
    description: 'Dynamic spreadsheet engineering, Monte Carlo risk simulation, linear programming optimization with Solver, statistical regression diagnostics, and corporate decision analysis.',
    modules: [
      {
        title: 'Course 1: Quantitative Modeling Fundamentals',
        duration: '4 weeks',
        topics: ['Deterministic vs Stochastic business models', 'Linear optimization and shadow prices', 'Scenario matrices and sensitivity analysis'],
      },
      {
        title: 'Course 2: Financial Spreadsheet Modeling',
        duration: '4 weeks',
        topics: ['Three-statement dynamic linkage (P&L, Balance Sheet, Cash Flow)', 'Debt schedule and interest circularities', 'Working capital corkscrew schedules'],
      },
      {
        title: 'Course 4: Risk and Decision Analysis',
        duration: '4 weeks',
        topics: ['Monte Carlo probability distributions', 'Value at Risk (VaR) calculation', 'Real options analysis in capital investments'],
      },
    ],
    prerequisites: ['Introductory Accounting', 'High School Mathematics / Excel proficiency'],
    skillsLearned: ['Financial Modeling', 'Monte Carlo Simulation', 'Spreadsheet Engineering', 'Linear Optimization', 'Valuation Scenarios'],
    enrollmentUrl: 'https://www.coursera.org/specializations/wharton-business-financial-modeling',
    estimatedStreamingDataMB: 3300,
    compressedPdfSizeKB: 98,
    compressedAudioSizeMB: 5.4,
    audioDurationMinutes: 16,
    compressedAudioNarrative: `This is the JanConnect business analytics audio synthesis for Wharton Business and Financial Modeling.

A professional three-statement financial model links the Income Statement, Balance Sheet, and Cash Flow Statement dynamically without circular reference errors.
Net Income from the Income Statement flows directly into Retained Earnings on the Balance Sheet and serves as the starting line of the Cash Flow Statement under Operating Activities.
Non-cash depreciation is added back, and changes in working capital assets and liabilities are adjusted to derive cash flow from operations.
Cash from investing accounts for capital expenditures. Cash from financing accounts for new debt issued or dividends paid.
The resulting net change in cash must tie exactly to the Cash and Equivalents line on the Balance Sheet.`,
    condensedNotesText: `# Wharton Financial Modeling Architecture Handout
*Course: Business Administration | Wharton Online | Alignment: 96%*

### 1. Three-Statement Dynamic Linkage Principles
\`\`\`
[Income Statement]
Revenue - COGS = Gross Profit
Operating Expenses -> EBITDA -> Net Income ----------------+
                                                           |
[Cash Flow Statement]                                      v
Net Income ------------------------------------------------+
+ D&A (Non-cash)
- Change in Working Capital
= Cash Flow from Operations (CFO)
+ Cash Flow from Investing (CFI) [CapEx]
+ Cash Flow from Financing (CFF) [Debt, Equity]
= Net Change in Cash --------------------------------------+
                                                           |
[Balance Sheet]                                            v
Assets = Liabilities + Equity                              |
Cash = Cash (Beginning) + Net Change in Cash <-------------+
Retained Earnings = RE (Beg) + Net Income - Dividends
\`\`\`
`,
  },

  // ==========================================
  // CIVIL & SUSTAINABLE ENGINEERING (civil)
  // ==========================================
  {
    id: 'cat_civil_01',
    courseId: 'civil',
    title: 'Advanced Reinforced Concrete Structural Design',
    provider: 'NPTEL / SWAYAM',
    instructor: 'Prof. B. Singh & IIT Roorkee Faculty',
    institution: 'IIT Roorkee',
    isFree: true,
    priceDisplay: '100% Free / Govt. SWAYAM',
    rating: 4.87,
    reviewCount: 13800,
    enrolledStudents: 49000,
    level: 'Advanced',
    durationWeeks: 12,
    weeklyEffortHours: 4,
    certificateOffered: true,
    syllabusAlignmentPercentage: 98,
    description: 'Limit State Design of beams and columns (IS 456 / Eurocode), flexural shear capacity, bond and anchorage, seismic detailing for earthquake resistance (IS 13920), and prestressed concrete.',
    modules: [
      {
        title: 'Module 1: Limit State Method (LSM) for Flexure',
        duration: '4 hours',
        topics: ['Stress-strain block parameters for concrete and steel', 'Balanced, under-reinforced, and over-reinforced sections', 'Moment of resistance $M_{u,\\lim}$ calculation'],
      },
      {
        title: 'Module 2: Shear, Torsion & Bond Stress',
        duration: '4 hours',
        topics: ['Nominal shear stress $\\tau_v$ vs design shear strength $\\tau_c$', 'Vertical stirrups and bent-up bars', 'Development length $L_d$ and hook anchorage'],
      },
      {
        title: 'Module 3: Earthquake-Resistant Seismic Detailing',
        duration: '4 hours',
        topics: ['Ductile detailing standards (IS 13920)', 'Strong-column weak-beam design philosophy', 'Confining hoop reinforcement and lap splicing'],
      },
    ],
    prerequisites: ['Structural Mechanics', 'Concrete Technology'],
    skillsLearned: ['IS 456 / Eurocode Design', 'Limit State Method', 'Earthquake-Resistant Detailing', 'Seismic Design', 'STAAD / ETABS Foundations'],
    enrollmentUrl: 'https://nptel.ac.in/courses/105107123',
    estimatedStreamingDataMB: 2700,
    compressedPdfSizeKB: 96,
    compressedAudioSizeMB: 5.3,
    audioDurationMinutes: 16,
    compressedAudioNarrative: `This is the JanConnect civil engineering audio lecture for Reinforced Concrete Design from IIT Roorkee.

In Limit State Design of reinforced concrete beams under IS 456, we enforce that all sections must be designed as Under-Reinforced. In an under-reinforced section, the tension steel yields before the concrete crushes in compression. This provides vital warning through wide cracking and large deflections before failure, protecting human lives. Over-reinforced sections are strictly forbidden because concrete crushes suddenly in explosive, brittle failure without prior warning.

The maximum depth of the neutral axis xu-max is determined by the yield strain of the steel: for Fe 415 steel, xu-max is 0.48 d; for Fe 500 steel, it is 0.46 d. The limiting moment of resistance Mu-lim equals 0.36 fck b xu-max times d minus 0.42 xu-max.

Review these coefficients before your structural design examinations.`,
    condensedNotesText: `# Reinforced Concrete Structural Design Handout
*Course: B.Tech Civil | IIT Roorkee NPTEL | Alignment: 98%*

### 1. Limiting Depth of Neutral Axis (IS 456:2000)
$$\\frac{x_{u,\\max}}{d} = \\frac{0.0035}{0.0055 + 0.87 f_y / E_s}$$
* For **Fe 250**: $x_{u,\\max} = 0.53 d$
* For **Fe 415**: $x_{u,\\max} = 0.48 d$
* For **Fe 500**: $x_{u,\\max} = 0.46 d$

### 2. Limiting Moment of Resistance ($M_{u,\\lim}$)
$$M_{u,\\lim} = 0.36 f_{ck} b x_{u,\\max} \\left(d - 0.42 x_{u,\\max}\\right)$$
* For Fe 415: $M_{u,\\lim} = 0.138 f_{ck} b d^2$
* For Fe 500: $M_{u,\\lim} = 0.133 f_{ck} b d^2$

### 3. Development Length ($L_d$)
$$L_d = \\frac{\\phi \\sigma_s}{4 \\tau_{bd}} = \\frac{0.87 f_y \\phi}{4 \\tau_{bd}}$$
where $\\tau_{bd}$ is the design bond stress (increased by 60% for deformed HYSD bars).
`,
  },
  {
    id: 'cat_civil_02',
    courseId: 'civil',
    title: 'STAAD.Pro & ETABS 2026 Structural Modeling Masterclass',
    provider: 'Udemy',
    instructor: 'Civil Infrastructure Design Academy',
    institution: 'Autodesk & Bentley Systems Partner',
    isFree: false,
    priceDisplay: '₹749 (Student 79% Off)',
    originalPrice: '₹3,599',
    rating: 4.81,
    reviewCount: 17200,
    enrolledStudents: 68000,
    level: 'Intermediate',
    durationWeeks: 8,
    weeklyEffortHours: 4,
    certificateOffered: true,
    syllabusAlignmentPercentage: 95,
    description: '3D structural modeling of multistory high-rise frames, wind & seismic load combination generation (IS 1893 / ASCE 7), shear wall design, and foundation slab detailing.',
    modules: [
      {
        title: 'Module 1: 3D Frame Geometry & Finite Element Modeling',
        duration: '4 hours',
        topics: ['Beam-column grid layout and offsets', 'Shell elements for slabs and shear walls', 'Fixed vs Pinned boundary supports'],
      },
      {
        title: 'Module 2: Dead, Live, Wind and Seismic Combinations',
        duration: '4.5 hours',
        topics: ['Dynamic response spectrum analysis', 'Base shear calculation $V_b = A_h W$', 'P-Delta secondary moment effects'],
      },
      {
        title: 'Module 3: Design Output & Detailing Verification',
        duration: '3.5 hours',
        topics: ['Steel reinforcement schedule extraction', 'Inter-story drift limitations ($< 0.004 h$)', 'Torsional irregularity checks'],
      },
    ],
    prerequisites: ['Structural Analysis', 'Reinforced Concrete Design basics'],
    skillsLearned: ['ETABS 2026', 'STAAD.Pro', 'Seismic Response Spectrum', 'Wind Load Modeling', 'Multi-Story Frame Design'],
    enrollmentUrl: 'https://www.udemy.com/course/etabs-staad-structural-design',
    estimatedStreamingDataMB: 2600,
    compressedPdfSizeKB: 90,
    compressedAudioSizeMB: 5.1,
    audioDurationMinutes: 15,
    compressedAudioNarrative: `This is the JanConnect civil engineering audio lecture for ETABS and STAAD.Pro structural modeling.

When modeling multistory high-rise buildings for earthquake zones, the equivalent static base shear Vb is calculated according to IS 1893: Vb equals Ah times W, where W is the total seismic weight of the structure, and Ah is the design horizontal seismic coefficient. Ah equals Z over 2, times I over R, times Sa over g, where Z is the seismic zone factor, I is the building importance factor, and R is the response reduction factor. For Special Moment Resisting Frames SMRF, R is 5.

In your software model, you must check inter-story drift under service lateral loads. The maximum drift between any two adjacent floors must not exceed zero point zero zero four times the story height h. If drift exceeds this limit, shear walls or increased column cross-sections must be introduced.`,
    condensedNotesText: `# ETABS & Multistory Seismic Modeling Handout
*Course: B.Tech Civil | Structural Infrastructure | Alignment: 95%*

### 1. Design Horizontal Seismic Base Shear ($V_b$)
$$V_b = A_h \\cdot W$$
$$A_h = \\frac{Z}{2} \\cdot \\frac{I}{R} \\cdot \\frac{S_a}{g}$$
* **Zone Factor $Z$**: Zone II (0.10), Zone III (0.16), Zone IV (0.24), Zone V (0.36).
* **Importance Factor $I$**: 1.5 for critical/emergency buildings, 1.2 for schools/residential $>200$, 1.0 for standard.
* **Response Reduction $R$**: $R = 5$ for SMRF (Special Moment Resisting Frame).

### 2. Story Drift Limitation Check (IS 1893:2016)
$$\\Delta_{\\text{drift}} = \\frac{\\delta_{i} - \\delta_{i-1}}{h_i} \\le 0.004$$
where $\\delta_i$ is floor displacement and $h_i$ is story height.
`,
  },
];
