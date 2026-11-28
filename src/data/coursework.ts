export type CourseStatus = 'completed' | 'in_progress'

export type CourseCategory =
  | 'Computing & AI'
  | 'Circuits & Systems'
  | 'Math & Foundations'
  | 'Health & Design'
  | 'Research & Robotics'
  | 'Communication'

export type CourseItem = {
  id: string
  code: string
  title: string
  term: string
  credits: number
  category: CourseCategory
  status: CourseStatus
  summary: string
  work: string[]
  topics: string[]
}

/** Relevant HKUST (and transfer-equivalent) coursework — no grades or CGA. */
export const coursework: CourseItem[] = [
  {
    id: 'comp2211',
    code: 'COMP2211',
    title: 'Exploring Artificial Intelligence',
    term: '2023-24 Spring',
    credits: 3,
    category: 'Computing & AI',
    status: 'completed',
    summary:
      'Hands-on intro to AI: search, ML, vision, language, and ethics — with Python labs and programming assignments on real application-style problems.',
    work: [
      'Built and evaluated classical ML models (Naïve Bayes, k-NN, k-means) and simple neural nets in Python.',
      'Worked through computer-vision and image-processing labs, including CNN-style pipelines.',
      'Applied search / game-tree ideas (minimax, alpha-beta) and discussed AI ethics and limits.',
    ],
    topics: ['Python for AI', 'Machine learning', 'Computer vision', 'Search', 'AI ethics'],
  },
  {
    id: 'comp2011',
    code: 'COMP2011',
    title: 'Programming with C++',
    term: '2024-25 Fall',
    credits: 4,
    category: 'Computing & AI',
    status: 'completed',
    summary:
      'Core C++ programming and data structures: memory, pointers, recursion, and early OOP for larger programs.',
    work: [
      'Implemented linked structures, stacks, queues, and recursive solutions in C++.',
      'Practiced dynamic allocation, pointers, and file I/O while debugging with standard toolchains.',
      'Defined classes to model abstract data types and break problems into functions.',
    ],
    topics: ['C++', 'Pointers', 'Data structures', 'Recursion', 'OOP basics'],
  },
  {
    id: 'comp2012',
    code: 'COMP2012',
    title: 'Object-Oriented Programming and Data Structures',
    term: '2024-25 Spring',
    credits: 4,
    category: 'Computing & AI',
    status: 'completed',
    summary:
      'Deeper OOP and classic data structures / algorithms for designing modular, reusable software.',
    work: [
      'Designed class hierarchies with encapsulation, inheritance, and polymorphism.',
      'Implemented and analyzed core structures (lists, trees, hashing) and algorithmic patterns.',
      'Wrote multi-file C++ projects emphasizing interfaces and correctness.',
    ],
    topics: ['OOP', 'Data structures', 'Algorithms', 'C++', 'Software design'],
  },
  {
    id: 'comp2611',
    code: 'COMP2611',
    title: 'Computer Organization',
    term: '2024-25 Spring',
    credits: 4,
    category: 'Computing & AI',
    status: 'completed',
    summary:
      'How hardware meets software: digital logic, ISA, assembly, datapath/control, pipelining, and memory.',
    work: [
      'Wrote and ran assembly programs against a modern ISA model (MIPS-style).',
      'Studied instruction representation, computer arithmetic, and processor datapath/control.',
      'Analyzed pipelining and memory-hierarchy tradeoffs at the hardware–software boundary.',
    ],
    topics: ['Digital logic', 'Assembly', 'ISA', 'Pipelining', 'Memory systems'],
  },
  {
    id: 'comp2711',
    code: 'COMP2711',
    title: 'Discrete Mathematical Tools for Computer Science',
    term: '2026-27 Fall',
    credits: 4,
    category: 'Math & Foundations',
    status: 'in_progress',
    summary:
      'Discrete math toolkit for CS: logic, proofs, combinatorics, graphs, and structures used in algorithms.',
    work: [
      'Practicing formal reasoning, induction, and combinatorial counting.',
      'Applying graph and discrete structures to algorithmic problem settings.',
    ],
    topics: ['Logic', 'Proofs', 'Combinatorics', 'Graphs', 'Discrete structures'],
  },
  {
    id: 'comp1021',
    code: 'COMP1021',
    title: 'Introduction to Computer Science',
    term: '2023-24 Fall',
    credits: 3,
    category: 'Computing & AI',
    status: 'completed',
    summary:
      'First-principles CS and programming foundations that unlocked later systems and AI coursework.',
    work: [
      'Learned core programming constructs, problem decomposition, and debugging habits.',
      'Built small programs that prepared for C++ / AI sequences.',
    ],
    topics: ['Programming fundamentals', 'Problem solving', 'CS foundations'],
  },
  {
    id: 'comp1029',
    code: 'COMP1029J / COMP1029V',
    title: 'Java & Excel VBA Bridging Courses',
    term: '2023-24 Winter',
    credits: 2,
    category: 'Computing & AI',
    status: 'completed',
    summary:
      'Short bridging modules to pick up Java programming and Excel VBA automation.',
    work: [
      'Completed Java bridging exercises for OOP syntax and basic program structure.',
      'Automated spreadsheet workflows with Excel VBA.',
    ],
    topics: ['Java', 'Excel VBA', 'Scripting'],
  },
  {
    id: 'isom3360',
    code: 'ISOM3360',
    title: 'Data Mining for Business Analytics',
    term: '2026-27 Fall',
    credits: 3,
    category: 'Computing & AI',
    status: 'in_progress',
    summary:
      'Applied data mining for analytics: turning tabular data into models and decision-ready insights.',
    work: [
      'Learning supervised / unsupervised mining techniques for business-style datasets.',
      'Connecting feature work, model choice, and evaluation to practical analytics questions.',
    ],
    topics: ['Data mining', 'Business analytics', 'Predictive modeling'],
  },
  {
    id: 'elec1100',
    code: 'ELEC1100',
    title: 'Introduction to Electro-Robot Design',
    term: '2024-25 Fall',
    credits: 4,
    category: 'Circuits & Systems',
    status: 'completed',
    summary:
      'Project-heavy robot design: sensing, circuits, control, and a team-built electro-mechanical system.',
    work: [
      'Designed and wired sensing / actuation circuits for a mobile robot platform.',
      'Integrated control logic and iterated hardware–software debugging toward a demo build.',
      'Collaborated on a full electro-robot design project from concept to working prototype.',
    ],
    topics: ['Robotics', 'Sensors', 'Control', 'Circuits', 'Prototyping'],
  },
  {
    id: 'elec1200',
    code: 'ELEC1200',
    title: 'A System View of Communications: from Signals to Packets',
    term: '2023-24 Spring',
    credits: 4,
    category: 'Circuits & Systems',
    status: 'completed',
    summary:
      'End-to-end communications stack — signals, noise, coding, modulation, multiplexing — centered on labs.',
    work: [
      'Completed multi-lab sequence covering channels, equalization, coding, and multiplexing concepts.',
      'Used MATLAB to simulate waveforms, analyze tradeoffs, and validate theory against practice.',
      'Studied layered models that connect physical signals up to packet-style exchange.',
    ],
    topics: ['Signals', 'Modulation', 'Coding', 'MATLAB', 'Networking basics'],
  },
  {
    id: 'elec2400',
    code: 'ELEC2400',
    title: 'Electronic Circuits',
    term: '2024-25 Spring',
    credits: 4,
    category: 'Circuits & Systems',
    status: 'completed',
    summary:
      'Circuit analysis foundations: DC/AC, phasors, frequency response, op-amps, transients, and diodes.',
    work: [
      'Solved DC/AC networks with KVL/KCL, Thevenin/Norton, and nodal/mesh methods.',
      'Analyzed op-amp circuits, first-order transients, and frequency response / Bode behavior.',
      'Used lab instruments and CAD simulation to measure and verify circuit designs.',
    ],
    topics: ['Circuit analysis', 'Op-amps', 'Frequency response', 'Lab instrumentation'],
  },
  {
    id: 'elec2100',
    code: 'ELEC2100',
    title: 'Signals and Systems',
    term: '2026-27 Fall',
    credits: 4,
    category: 'Circuits & Systems',
    status: 'in_progress',
    summary:
      'LTI systems, Fourier/Laplace analysis, sampling, and MATLAB-based signal processing foundations.',
    work: [
      'Studying continuous/discrete-time transforms and convolution for LTI systems.',
      'Applying sampling theory and MATLAB to process, analyze, and plot signals.',
    ],
    topics: ['Fourier analysis', 'LTI systems', 'Sampling', 'MATLAB'],
  },
  {
    id: 'elec2600',
    code: 'ELEC2600',
    title: 'Probability and Random Processes in Engineering',
    term: '2026-27 Fall',
    credits: 4,
    category: 'Math & Foundations',
    status: 'in_progress',
    summary:
      'Probability, random variables, and stochastic processes for engineering inference and modeling.',
    work: [
      'Building probability models for engineering experiments and random phenomena.',
      'Using Python to simulate, analyze, and visualize probabilistic quantities.',
    ],
    topics: ['Probability', 'Random variables', 'Stochastic processes', 'Python'],
  },
  {
    id: 'math2111',
    code: 'MATH2111',
    title: 'Matrix Algebra and Applications',
    term: '2024-25 Fall',
    credits: 3,
    category: 'Math & Foundations',
    status: 'completed',
    summary:
      'Linear algebra for engineering: matrices, systems, eigenvalues, and applications to computation.',
    work: [
      'Solved linear systems and explored matrix factorizations / transformations.',
      'Connected eigen-analysis and vector spaces to engineering problem formulations.',
    ],
    topics: ['Linear algebra', 'Eigenvalues', 'Matrix methods'],
  },
  {
    id: 'math2011',
    code: 'MATH2011',
    title: 'Introduction to Multivariable Calculus',
    term: '2024-25 Spring',
    credits: 3,
    category: 'Math & Foundations',
    status: 'completed',
    summary:
      'Multivariable differentiation and integration used across signals, probability, and ML math.',
    work: [
      'Worked with partial derivatives, gradients, multiple integrals, and vector calculus basics.',
      'Applied multivariable tools to engineering-style calculation problems.',
    ],
    topics: ['Multivariable calculus', 'Gradients', 'Multiple integrals'],
  },
  {
    id: 'math1014',
    code: 'MATH1014',
    title: 'Calculus II',
    term: '2023-24 Spring',
    credits: 3,
    category: 'Math & Foundations',
    status: 'completed',
    summary:
      'Integral calculus and series foundations supporting later engineering analysis courses.',
    work: [
      'Practiced advanced integration techniques and infinite series.',
      'Built fluency needed for signals, probability, and physics follow-ons.',
    ],
    topics: ['Integration', 'Series', 'Calculus'],
  },
  {
    id: 'engg1300',
    code: 'ENGG1300',
    title: 'Design Thinking for Health Innovation',
    term: '2024-25 Fall',
    credits: 3,
    category: 'Health & Design',
    status: 'completed',
    summary:
      'Project-based design thinking for real health needs: empathize → define → ideate → prototype → test.',
    work: [
      'Ran user research and problem framing around unmet health / wellness needs.',
      'Iterated physical and digital prototypes (cardboard, 3D printing, app mockups) in a multidisciplinary team.',
      'Pitched prototypes and documented the design process end-to-end.',
    ],
    topics: ['Design thinking', 'Health innovation', 'Prototyping', 'User research'],
  },
  {
    id: 'urop1000',
    code: 'UROP1000',
    title: 'Undergraduate Research Opportunities',
    term: '2025-26 Summer',
    credits: 0,
    category: 'Research & Robotics',
    status: 'completed',
    summary:
      'Structured undergraduate research placement — foundation for AI-in-biomedicine work at HKUST.',
    work: [
      'Joined supervised research activity tied to generative AI / clinical education themes.',
      'Practiced research framing, experimentation habits, and academic communication.',
    ],
    topics: ['Undergraduate research', 'AI for education', 'Scientific method'],
  },
  {
    id: 'elec4220',
    code: 'ELEC4220',
    title: 'Robotics: Modeling, Control and Planning',
    term: '2025-26 Summer (VinUniversity → HKUST transfer)',
    credits: 3,
    category: 'Research & Robotics',
    status: 'completed',
    summary:
      'Robot modeling, control, and motion planning — transferred from VinUniversity study abroad.',
    work: [
      'Studied kinematic/dynamic models and control strategies for robotic systems.',
      'Explored planning methods that connect perception, state, and motion goals.',
    ],
    topics: ['Robot modeling', 'Control', 'Motion planning'],
  },
  {
    id: 'lang2030',
    code: 'LANG2030',
    title: 'Technical Communication I',
    term: '2024-25 Spring',
    credits: 3,
    category: 'Communication',
    status: 'completed',
    summary:
      'Engineering writing and presentation skills for reports, proposals, and technical audiences.',
    work: [
      'Wrote and revised technical documents with clear structure and evidence.',
      'Practiced presenting engineering ideas to mixed technical audiences.',
    ],
    topics: ['Technical writing', 'Presentations', 'Engineering communication'],
  },
]

export const courseCategories = [
  'All',
  'Computing & AI',
  'Circuits & Systems',
  'Math & Foundations',
  'Health & Design',
  'Research & Robotics',
  'Communication',
] as const
