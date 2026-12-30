/* ==========================================================================
   Portfolio Data — Hrithik Kumar Yadav (Resume Source of Truth)
   ========================================================================== */

window.PORTFOLIO = {
  profile: {
    name: 'Hrithik Kumar Yadav',
    email: 'hrithikkryadav@gmail.com',
    phone: '+91 9007924535',
    location: 'Chandigarh, India',
    degree: 'B.Tech, Computer Science and Engineering',
    university: 'CGC University, Mohali',
    grad: 'Expected 2028',
    links: {
      github: 'https://github.com/HrithiKKY',
      linkedin: 'https://www.linkedin.com/in/hrithikky/'
    }
  },

  timeline: [
    {
      period: 'Jun 2026 – Jul 2026',
      chip: 'UF',
      place: 'Uncle Fab',
      role: 'Web Development Intern · Backend & Databases',
      points: [
        'Worked on backend development using Node.js and Express.js, supporting server-side application functionality.',
        'Worked with MongoDB and PostgreSQL for data storage and database operations.',
        'Contributed to REST API development and authentication-related functionality.'
      ]
    },
    {
      period: 'Feb 2026 – Apr 2026',
      chip: 'TK',
      place: 'Tensorik',
      role: 'COO Intern · Growth & Lead Operations',
      points: [
        'Contributed to website design and improvements, supporting the company’s digital presence and visitor experience.',
        'Supported lead operations, including coordination and day-to-day processes for managing incoming business leads.',
        'Contributed to website growth to more than 1,000 monthly visitors.'
      ]
    },
    {
      period: 'Expected 2028',
      chip: 'CU',
      place: 'CGC University, Mohali',
      role: 'B.Tech, Computer Science and Engineering',
      points: [
        'Focused on Data Structures & Algorithms, OOP, System Design, Database Design, and API Development.',
        'Ranked Top 1% among 500 teams at Hack for Impact, IIIT Delhi.',
        'Secured a top-three position in the National Science Day competition across CGC University.'
      ]
    },
    {
      period: 'Leadership · 2 Years',
      chip: 'IS',
      place: 'ISTE, CGC University',
      role: 'President (1-Year Term) & Community Builder',
      points: [
        'Served a one-year term as President, leading student-community engineering initiatives.',
        'Received the ISTE Best Student Award (2025).',
        'Organized three national-level hackathons from the ground up through successful execution.',
        'Worked with leading brands on collaborations and sponsorships over a two-year period.'
      ]
    },
    {
      period: 'Certifications & Connect',
      chip: 'HK',
      place: 'Credentials & Links',
      role: 'Continuous learning across software engineering & AI',
      points: [],
      credentials: [
        {
          code: 'JP',
          title: 'Software Engineering Job Simulation',
          sub: 'JPMorgan Chase & Co.'
        },
        {
          code: 'AI',
          title: 'AI Fluency: Framework and Foundations',
          sub: 'Claude'
        }
      ],
      showSocials: true
    }
  ],

  worksPanels: [
    {
      index: '01',
      title: 'AI & Retrieval',
      tag: 'Low-latency RAG pipelines, hybrid search, and automated LLM grounding evaluations.',
      coverType: 'careeriq',
      items: [
        {
          id: 'careeriq',
          name: 'CareerIQ AI — RAG Assistant',
          num: '450 ms P50',
          tag: 'FastAPI · FAISS'
        },
        {
          id: 'llm-judge',
          name: 'LLM-as-a-Judge Grounding Suite',
          num: '−84% halluc.',
          tag: '67-test CI'
        },
        {
          id: 'token-opt',
          name: 'Hybrid SQL + Vector Compression',
          num: '−58% tokens',
          tag: 'BGE · asyncpg'
        }
      ],
      footLabel: 'Core Stack',
      footVal: 'Python · FastAPI · FAISS · BGE-small · PostgreSQL · Docker · LangChain · LangGraph'
    },

    {
      index: '02',
      title: 'Vector Systems',
      tag: 'Nearest-neighbor indexing implemented from scratch in C++ with side-by-side comparison.',
      coverType: 'vectordb',
      items: [
        {
          id: 'vectordb',
          name: 'VectorDB — C++ Engine',
          num: 'From Scratch',
          tag: 'HNSW · KD-Tree'
        },
        {
          id: 'ollama-rag',
          name: 'Local Ollama RAG Pipeline',
          num: 'Offline LLM',
          tag: 'Web UI'
        },
        {
          id: 'vector-lab',
          name: 'Interactive 2D Search Lab',
          num: 'Try Live ↗',
          tag: 'Click to launch'
        }
      ],
      footLabel: 'Algorithms',
      footVal: 'HNSW Multi-Layer Graph · KD-Tree Axis Splits · Brute-Force Exact Scan'
    },

    {
      index: '03',
      title: 'SaaS & Backend',
      tag: 'Multi-tenant workspaces, role-based access control, authentication, and server-side APIs.',
      coverType: 'mango',
      items: [
        {
          id: 'mango',
          name: 'Mango — Multi-Tenant SaaS',
          num: 'RBAC',
          tag: 'React · Express'
        },
        {
          id: 'mango-auth',
          name: 'OAuth 2.0, Sessions & JWT Layer',
          num: 'Full Auth',
          tag: 'Zod · Mongoose'
        },
        {
          id: 'internships',
          name: 'Uncle Fab & Tensorik Work',
          num: '1,000+/mo',
          tag: 'Internships'
        }
      ],
      footLabel: 'Backend & Data',
      footVal: 'Node.js · Express.js · MongoDB · PostgreSQL · Redis · WebSocket · BullMQ'
    },

    {
      index: '04',
      title: 'Skills & Impact',
      tag: 'Competitive hackathons, community leadership, and the full engineering stack.',
      coverType: 'impact',
      items: [
        {
          id: 'hack-iiit',
          name: 'Hack for Impact, IIIT Delhi',
          num: 'Top 1%',
          tag: '500 teams'
        },
        {
          id: 'iste',
          name: 'ISTE Leadership & Hackathons',
          num: '3× National',
          tag: 'Best Student ’25'
        },
        {
          id: 'skills-all',
          name: 'Complete Technical Stack',
          num: '7 Domains',
          tag: 'Open sheet ↗'
        }
      ],
      footLabel: 'Awards',
      footVal: 'Top 1% IIIT Delhi · ISTE Best Student Award 2025 · Top 3 National Science Day'
    }
  ],

  details: {
    careeriq: {
      kicker: 'Project 01 · AI & Retrieval',
      title: 'CareerIQ AI',
      sub: 'RAG-Based Career Assistant built with FastAPI, FAISS, BGE-small, PostgreSQL, and Docker.',
      badges: [
        'Python',
        'FastAPI',
        'FAISS',
        'BGE-small',
        'PostgreSQL',
        'asyncpg',
        'Docker'
      ],
      metrics: [
        { value: '450 ms', label: 'P50 Latency' },
        { value: '−58%', label: 'Context Tokens' },
        { value: '−84%', label: 'Hallucinations' }
      ],
      diagram: 'careeriq',
      quote: '“Combines dense semantic search with pooled SQL queries across 10+ tables, gated by automated grounding checks.”',
      bullets: [
        'Built a FastAPI RAG service combining FAISS vector search with PostgreSQL queries across 10+ relational tables.',
        'Used BGE-small embeddings and asyncpg connection pooling to achieve 450 ms P50 latency and cut context tokens by 58%.',
        'Implemented conversational query rewriting and LLM-as-a-Judge grounding checks (0.60 relevance threshold, up to 2 retries).',
        'Evaluated with a 67-test CI suite and reported an 84% reduction in hallucinations.'
      ]
    },

    'llm-judge': {
      kicker: 'CareerIQ AI · Evaluation',
      title: 'LLM-as-a-Judge Suite',
      sub: 'Automated hallucination detection and retry control verified on every CI run.',
      badges: [
        'LLM Evaluation',
        'LLM-as-a-Judge',
        'CI/CD',
        '67-Test Suite',
        'Prompt Engineering'
      ],
      metrics: [
        { value: '0.60', label: 'Relevance Threshold' },
        { value: '2×', label: 'Max Auto Retries' },
        { value: '−84%', label: 'Hallucinations' }
      ],
      diagram: 'careeriq',
      quote: '“Answers that fail the 0.60 grounding check trigger targeted retries before reaching the user.”',
      bullets: [
        'Built conversational query rewriting to turn ambiguous multi-turn questions into standalone retrieval queries.',
        'Enforced LLM-as-a-Judge grounding checks with a 0.60 relevance threshold and up to 2 retries.',
        'Continuous regression evaluation backed by a 67-test CI suite.'
      ]
    },

    'token-opt': {
      kicker: 'CareerIQ AI · Performance',
      title: 'Hybrid Retrieval & Speed',
      sub: 'Pairing FAISS vector recall with asyncpg PostgreSQL pooling to hit 450 ms P50.',
      badges: [
        'asyncpg',
        'FAISS',
        'BGE-small',
        'PostgreSQL',
        'Hybrid Search'
      ],
      metrics: [
        { value: '10+', label: 'Postgres Tables' },
        { value: '450 ms', label: 'P50 Response' },
        { value: '−58%', label: 'Context Tokens' }
      ],
      diagram: 'careeriq',
      bullets: [
        'Pooled PostgreSQL connections via asyncpg eliminate per-request handshake overhead.',
        'Compact BGE-small embeddings keep local vector lookup fast inside Docker containers.',
        'Selective retrieval and evidence packing cut prompt context tokens by 58%.'
      ]
    },

    vectordb: {
      kicker: 'Project 02 · Systems Engineering',
      title: 'VectorDB (C++)',
      sub: 'A vector database built from scratch in C++ with an interactive side-by-side web UI.',
      badges: [
        'C++',
        'HNSW',
        'KD-Tree',
        'Brute-Force',
        'Web UI',
        'Ollama'
      ],
      metrics: [
        { value: '3', label: 'Search Algorithms' },
        { value: 'C++', label: 'From Scratch' },
        { value: 'Ollama', label: 'Local LLM RAG' }
      ],
      diagram: 'vectordb',
      quote: '“Side-by-side comparison of HNSW, KD-Tree, and brute-force search — built without black-box index libraries.”',
      bullets: [
        'Implemented a custom vector database engine from scratch in C++.',
        'Added HNSW, KD-Tree, and brute-force search with a web UI for visual comparison.',
        'Integrated a retrieval-augmented generation pipeline powered by a local LLM through Ollama.'
      ],
      ctaLabel: 'Open Interactive 2D Search Lab →',
      ctaAction: 'vector-lab'
    },

    'ollama-rag': {
      kicker: 'VectorDB · Local Inference',
      title: 'Local Ollama RAG',
      sub: 'Fully local retrieval-augmented generation connecting the C++ vector engine to Ollama.',
      badges: [
        'Ollama',
        'C++',
        'RAG',
        'Vector Search',
        'Web UI'
      ],
      metrics: [
        { value: '100%', label: 'Local Inference' },
        { value: '3', label: 'Selectable Indexes' },
        { value: 'Web UI', label: 'Query Console' }
      ],
      diagram: 'vectordb',
      bullets: [
        'Queries flow directly from the web UI into the C++ VectorDB index.',
        'Top-K retrieved context is passed to a local LLM running through Ollama.',
        'Lets you swap between HNSW, KD-Tree, and brute-force retrieval live.'
      ],
      ctaLabel: 'Open Interactive 2D Search Lab →',
      ctaAction: 'vector-lab'
    },

    'vector-lab': {
      kicker: 'Interactive Simulation · N = 90 Vectors',
      title: 'Vector Search Lab',
      sub: 'Click or drag anywhere on the canvas to compare HNSW, KD-Tree, and Brute-Force on the exact same query.',
      badges: [
        'Interactive',
        'HNSW',
        'KD-Tree',
        'Brute-Force',
        'Live Recall@K'
      ],
      isLab: true
    },

    mango: {
      kicker: 'Project 03 · Multi-Tenant SaaS',
      title: 'Mango',
      sub: 'Multi-tenant project management platform for multi-workspace collaboration.',
      badges: [
        'React',
        'TypeScript',
        'Node.js',
        'Express',
        'MongoDB',
        'Tailwind CSS',
        'Shadcn UI'
      ],
      metrics: [
        { value: 'RBAC', label: 'Role-Based Access' },
        { value: 'Multi', label: 'Workspaces' },
        { value: 'Analytics', label: 'Project Insights' }
      ],
      diagram: 'mango',
      quote: '“Designed for multiple isolated workspaces with clean role permissions, task tracking, and live project analytics.”',
      bullets: [
        'Developed multi-workspace collaboration covering task tracking, project management, RBAC, and data analytics.',
        'Built responsive workflows with React, Tailwind CSS, Shadcn UI, React Query, React Hook Form, and Zod.',
        'Backend powered by Express, Mongoose, Google OAuth 2.0, cookie-based sessions, and JWT authentication.'
      ],
      repoKey: 'mangoRepo',
      ctaLabel: 'GitHub Repository (add URL in js/data.js)'
    },

    'mango-auth': {
      kicker: 'Mango SaaS · Security & Forms',
      title: 'OAuth 2.0 & RBAC Layer',
      sub: 'Dual session and JWT authentication paired with strict Zod schema validation.',
      badges: [
        'Google OAuth 2.0',
        'Cookie Sessions',
        'JWT',
        'Zod',
        'React Hook Form',
        'Express'
      ],
      metrics: [
        { value: 'OAuth', label: 'Google Sign-In' },
        { value: 'JWT', label: 'Token + Cookies' },
        { value: 'Zod', label: 'Schema Guard' }
      ],
      diagram: 'mango',
      bullets: [
        'Supports Google OAuth 2.0 alongside cookie-based sessions and JWT authentication.',
        'Enforces workspace-scoped role-based access control across protected backend routes.',
        'Validates frontend forms and inputs via React Hook Form and Zod schemas.'
      ]
    },

    internships: {
      kicker: 'Experience · 2026',
      title: 'Uncle Fab & Tensorik',
      sub: 'Hands-on internships spanning backend Node.js engineering and growth operations.',
      badges: [
        'Node.js',
        'Express.js',
        'MongoDB',
        'PostgreSQL',
        'REST APIs',
        'Lead Ops'
      ],
      metrics: [
        { value: '2', label: 'Internships' },
        { value: '1,000+', label: 'Monthly Visitors' },
        { value: 'Dual DB', label: 'Mongo + Postgres' }
      ],
      bullets: [
        'Uncle Fab (Jun–Jul 2026, Web Dev Intern): Backend development with Node.js, Express.js, MongoDB, PostgreSQL, REST APIs, and authentication.',
        'Tensorik (Feb–Apr 2026, COO Intern): Website design/improvements, lead operations coordination, and growth past 1,000 monthly visitors.'
      ]
    },

    'hack-iiit': {
      kicker: 'Achievement · National Hackathon',
      title: 'Hack for Impact — IIIT Delhi',
      sub: 'Ranked in the top 1% among 500 competing teams.',
      badges: [
        'Top 1%',
        '500 Teams',
        'IIIT Delhi',
        'National Science Day Top 3'
      ],
      metrics: [
        { value: 'Top 1%', label: 'Final Standing' },
        { value: '500', label: 'Competing Teams' },
        { value: 'Top 3', label: 'Science Day CGC' }
      ],
      bullets: [
        'Ranked in the top 1% among 500 teams at Hack for Impact, IIIT Delhi.',
        'Secured a top-three position in the National Science Day competition across CGC University.'
      ]
    },

    iste: {
      kicker: 'Leadership & Community',
      title: 'ISTE, CGC University',
      sub: 'Served a one-year term as President and received the ISTE Best Student Award (2025).',
      badges: [
        'President',
        '3× National Hackathons',
        'Best Student Award 2025',
        'Sponsorships'
      ],
      metrics: [
        { value: '3×', label: 'National Hackathons' },
        { value: '2 yrs', label: 'Brand Sponsorships' },
        { value: '2025', label: 'Best Student Award' }
      ],
      bullets: [
        'President, ISTE, CGC University — served a one-year term.',
        'Organized three national-level hackathons from the ground up through successful execution.',
        'Worked with leading brands on collaborations and sponsorships over a two-year period.',
        'Received the ISTE Best Student Award (2025).'
      ]
    },

    'skills-all': {
      kicker: 'Technical Arsenal',
      title: 'Complete Stack',
      sub: 'Everything from systems-level C++ and Go to modern React, RAG, and cloud DevOps.',
      badges: [
        'Languages',
        'Frontend',
        'Backend',
        'AI / LLM',
        'Databases',
        'Cloud / DevOps',
        'Core CS'
      ],
      isSkillsSheet: true
    }
  },

  skills: [
    {
      group: 'Languages',
      items: ['Python', 'C++', 'JavaScript', 'TypeScript', 'Go']
    },
    {
      group: 'Frontend',
      items: [
        'React',
        'Next.js',
        'Tailwind CSS',
        'TanStack Query',
        'Zustand',
        'HTML5',
        'CSS3',
        'Shadcn UI'
      ]
    },
    {
      group: 'Backend',
      items: [
        'Node.js',
        'Express.js',
        'FastAPI',
        'REST APIs',
        'WebSocket',
        'Socket.IO',
        'BullMQ',
        'Authentication'
      ]
    },
    {
      group: 'AI / LLM',
      items: [
        'RAG',
        'LangChain',
        'LangGraph',
        'AI Agents',
        'Hybrid Search',
        'Vector Databases',
        'LLM Evaluation',
        'LLM-as-a-Judge',
        'Prompt Engineering'
      ]
    },
    {
      group: 'Databases',
      items: [
        'PostgreSQL',
        'MongoDB',
        'MySQL',
        'Redis',
        'FAISS'
      ]
    },
    {
      group: 'Cloud / DevOps',
      items: [
        'AWS (EC2, S3, CloudFront)',
        'Docker',
        'Kubernetes',
        'GitHub Actions',
        'CI/CD'
      ]
    },
    {
      group: 'Core Concepts',
      items: [
        'Data Structures & Algorithms',
        'OOP',
        'System Design',
        'Database Design',
        'API Development'
      ]
    }
  ]
};