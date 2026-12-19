// Single source of truth for portfolio content, resume (omits phone publicly), and pit-wall terminal.

export const profile = {
  name: 'Tanmay Agarwal',
  shortMark: 'TA // 01',
  handle: 'tanmay',
  role: 'Backend, Data & Systems Engineering',
  location: 'Noida, India',
  email: 'agarwal.tanmay2007@gmail.com',
  github: {
    label: 'github.com/WarMachine108',
    url: 'https://github.com/WarMachine108',
  },
  linkedin: {
    label: 'linkedin.com/in/tanmay-agarwal-910363341',
    url: 'https://linkedin.com/in/tanmay-agarwal-910363341',
  },
  education: {
    degree: 'Integrated Dual Degree in Computer Science',
    institution: 'Jaypee Institute of Information Technology, Noida',
    period: '2024 – 2029 (expected)',
  },
  onTrack: {
    label: 'On-track',
    headline:
      'I build backend and systems software: a version control system with its own merge engine, a messaging protocol over raw TCP, and a pipeline that streams Shopify orders into analytics.',
    specs: [
      { key: 'Systems', val: 'C++17, TCP sockets, multithreading' },
      { key: 'Backend', val: 'Python, Django, PostgreSQL' },
      { key: 'Data', val: 'Kafka, Debezium, ClickHouse' },
    ],
  },
  offTrack: {
    label: 'Off-track',
    headline:
      "On race weekends I'm watching F1. Otherwise it's Valorant or Forza, usually with music on. I even built my own player for it.",
    specs: [
      { key: 'Watching', val: 'Formula 1' },
      { key: 'Playing', val: 'Valorant, Forza' },
      { key: 'Listening', val: 'Music, always on' },
    ],
  },
  hobbies: [
    {
      name: 'F1',
      note: 'Following race weekends',
    },
    {
      name: 'Gaming',
      note: 'Valorant and Forza',
    },
    {
      name: 'Music',
      note: 'Always listening',
    },
  ],
  skills: [
    {
      category: 'Languages',
      key: 'languages',
      items: ['C++', 'C', 'Python', 'Java', 'SQL', 'JavaScript'],
    },
    {
      category: 'Backend & Data',
      key: 'backend',
      items: [
        'Django',
        'PostgreSQL',
        'MySQL',
        'Firebase',
        'Kafka',
        'Debezium',
        'ClickHouse',
      ],
    },
    {
      category: 'Web & Content',
      key: 'web',
      items: ['Astro', 'HTML', 'CSS', 'Markdown'],
    },
    {
      category: 'Systems',
      key: 'systems',
      items: [
        'Data structures and algorithms',
        'Object-oriented programming',
        'TCP sockets',
        'Multithreading',
      ],
    },
    {
      category: 'ML & Libraries',
      key: 'ml',
      items: ['PyTorch', 'scikit-learn', 'NumPy', 'pandas'],
    },
    {
      category: 'Tools & Cloud',
      key: 'tools',
      items: [
        'Git',
        'Linux',
        'Docker',
        'Postman',
        'Vercel',
        'GitHub Actions',
        'Maven',
        'CMake',
        'Python unittest',
        'JUnit',
      ],
    },
    {
      category: 'Architecture Research',
      key: 'architecture',
      items: [
        'Citus',
        'Redis caching',
        'OLTP/OLAP',
        'Tenant sharding',
        'Materialized views',
      ],
    },
  ],
  experience: [
    {
      slug: 'axentra-os',
      pos: 'P1',
      stripe: 'red',
      role: 'Database Engineer Intern',
      company: 'AXENTRA OS',
      period: 'May 2026 – Aug 2026',
      stack: ['Django', 'PostgreSQL', 'Debezium', 'Kafka', 'ClickHouse', 'Docker Compose', 'Prometheus', 'Grafana'],
      summary:
        'Built a Shopify webhook ingestion receiver in Django feeding a PostgreSQL → Debezium → Kafka → ClickHouse CDC pipeline with Prometheus and Grafana monitoring.',
      bullets: [
        'Developed a Django webhook receiver to ingest Shopify orders into PostgreSQL, updating records by unique Shopify order ID and preserving order attributes and raw JSON payloads.',
        'Configured PostgreSQL logical replication and a Debezium connector with initial snapshots to capture order-table changes and publish them to Kafka.',
        'Configured a Docker Compose environment for PostgreSQL, Kafka, Debezium, and ClickHouse with persistent storage and service health checks; added Prometheus collection of ClickHouse metrics and a Grafana service.',
        'Researched PostgreSQL-to-ClickHouse CDC and Citus-based sharding for multi-tenant analytics; proposed materialized-view rollups, Redis caching, and tenant-aware query access.',
      ],
    },
  ],
  projects: [
    {
      slug: 'kitsuma',
      pos: 'P1',
      stripe: 'red',
      title: 'KITSUMA',
      category: 'Systems / VCS',
      stack: ['C++17', 'Python 3', 'PostgreSQL', 'Myers Diff', 'unittest'],
      summary:
        'Built a hierarchy-based mini-git combining C++17 Myers three-way merging, PostgreSQL folder permissions, ordered review routing, and 10,000+ randomized merge checks.',
      repoUrl: 'https://github.com/WarMachine108/KITSUMA',
      bullets: [
        'Built a Git-inspired version control system with PostgreSQL schemas for folder permissions, ordered reviews, and Python file-submission workflows.',
        'Integrated C++ three-way merging with permission gates, ordered reviews, and revision checks to reject unauthorized or stale changes.',
        'Added 16 Python tests for permissions, rollback, and stale revisions, plus 10,000 randomized C++ cases checking diff reconstruction and merge behavior.',
      ],
    },
    {
      slug: 'netflex',
      pos: 'P2',
      stripe: 'yellow',
      title: 'NetFlex',
      category: 'Networking / Protocol',
      stack: ['C++17', 'Winsock2', 'Win32 API', 'Multithreading'],
      summary:
        'Implemented a custom TCP application-layer protocol in C++17 with 8-byte binary framing, 65,536-byte payload validation, mutex-protected worker queues, and live byte inspection.',
      repoUrl: 'https://github.com/WarMachine108/Netflex-Application-level-protocol',
      bullets: [
        'Implemented TCP message framing with 8-byte headers, a 65,536-byte payload limit, partial reads/writes, and rejection of malformed or truncated messages.',
        'Separated client/server worker threads from the UI using mutex-protected queues and condition variables; used RAII to release sockets on exit and exceptions.',
      ],
    },
    {
      slug: 'stock-market-simulator',
      pos: 'P3',
      stripe: 'cobalt',
      title: 'Stock Market Simulator',
      category: 'Desktop / FinTech',
      stack: ['Java 21', 'JavaFX', 'Maven Wrapper', 'JUnit', 'GitHub Actions'],
      summary:
        'Built a JavaFX paper trading app fetching Yahoo Finance quotes with decimal monetary math, atomic JSON saves with recovery backups, and 40 JUnit regression tests.',
      repoUrl: 'https://github.com/WarMachine108/Stock-market-simulator',
      bullets: [
        'Developed a paper trading app with Yahoo Finance quotes, historical charts, background data fetching, and weighted-average portfolio cost tracking.',
        'Fixed buy/sell balance updates by routing UI trades through account logic; added decimal monetary arithmetic and recoverable JSON saves that preserve state on write failures.',
        'Added 40 JUnit regression cases covering invalid trades, failed saves, corrupt files, and API errors; automated Maven tests with GitHub Actions.',
      ],
    },
    {
      slug: 'resonance-music-player',
      pos: 'P4',
      stripe: 'silver',
      title: 'Resonance Music Player',
      category: 'Systems / Audio TUI',
      stack: ['C++17', 'FTXUI', 'BASS Audio', 'CMake', 'Ninja'],
      summary:
        'Built a Windows C++17 terminal music player featuring dual AVL sorting, hash-map lookup, linked-list playlists, BASS FFT spectrum, and atomic metadata saves.',
      repoUrl: 'https://github.com/WarMachine108/Music-player',
      bullets: [
        'Built a terminal music player combining custom AVL-tree sorting, BASS playback, a linked-list playlist, and hash-map metadata lookup.',
        'Protected metadata saves with file locking, stale-write checks, backups, and atomic replacement; supplied a reproducible Windows CMake build.',
      ],
    },
  ],
  leadership: [
    {
      role: 'Core Member',
      org: 'Open Source Developers Community',
      period: 'Jul 2025 – Jul 2026',
      summary:
        "Contributed question assets through a merged pull request to OSDC's Git orientation event repository.",
    },
    {
      role: 'Secretary',
      org: 'CODE Club, Apeejay School Noida',
      period: 'Apr 2023 – Feb 2024',
      summary:
        'Coordinated planning, logistics, and execution for the CODE 2023-24 technical event.',
    },
  ],
  demoVideos: {
    kitsuma: {
      src: '/demos/kitsuma-demo.mp4',
      poster: '/demos/kitsuma-poster.jpg',
      caption:
        'Project creation, role-scoped checkout (admin README hidden), conflicting edits by Alice and Bob, ranked review routing, live C++17 Myers 3-way merge conflict resolution, and clean pulls.',
    },
    netflex: {
      src: '/demos/netflex-demo.mp4',
      poster: '/demos/netflex-poster.jpg',
      caption:
        'Live Client (127.0.0.1:54000) and Server (0.0.0.0:54000) terminals running sample frames, custom text echoes, /ping, 8-byte NF header inspection, and frame replay animation.',
    },
    'stock-market-simulator': {
      src: '/demos/stock-market-simulator-demo.mp4',
      poster: '/demos/stock-market-simulator-poster.jpg',
      caption:
        'Offline demo mode: buying RELIANCE.NS and TCS.NS, inspecting the RELIANCE.NS price history chart (1D / 1M), selling a holding, and refreshing quotes with live cash/holdings updates.',
    },
    'resonance-music-player': {
      src: '/demos/Resonance_MusicPlayer_Demo.mp4',
      poster: '/demos/resonance-poster.jpg',
      caption:
        'Terminal music player walkthrough with playback, pause/resume, seeking, volume control, sorting, filtering, track switching, and the live BASS FFT spectrum.',
    },
  },
};
