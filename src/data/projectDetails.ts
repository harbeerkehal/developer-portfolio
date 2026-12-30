export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectArchitectureStep {
  title: string;
  description: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectDetailSection {
  title: string;
  paragraphs: string[];
  metrics?: ProjectMetric[];
  metricNote?: string;
}

export interface ProjectDetail {
  id: string;
  projectType: string;
  overview: string;
  motivation: string;
  contribution: string;
  features: ProjectFeature[];
  architecture: {
    description: string;
    steps: ProjectArchitectureStep[];
    note?: string;
  };
  sections: ProjectDetailSection[];
  githubUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
}

export const projectDetails: ProjectDetail[] = [
  {
    id: 'relay',
    projectType: 'Independent software project',
    githubUrl: 'https://github.com/harbeerkehal/relay',
    demoUrl: 'https://relay-portfolio.onrender.com',
    demoLabel: 'View read-only demo',

    overview:
      'An API monitoring platform built with Go, PostgreSQL and Redis Streams. Relay tracks endpoint availability, records outages and sends webhook alerts when services fail or recover.',

    motivation:
      'I wanted to build a monitoring tool that did more than report whether an endpoint was down. I also wanted to understand how distributed workers could recover from failures without duplicating incident records or alerts.',

    contribution:
      'I developed the project independently, moving from a Node.js and SQLite prototype to a distributed Go application. I designed the job scheduler, database, worker recovery logic and webhook delivery system, then tested and deployed the application.',

    features: [
      {
        title: 'Endpoint monitoring',
        description: 'Scheduled or manual HTTP checks with configurable status codes, intervals and failure thresholds.',
      },
      {
        title: 'Incident investigation',
        description: 'Latency trends, check history and outage records linked directly to alert deliveries.',
      },
      {
        title: 'Webhook delivery',
        description: 'Outage and recovery alerts with automatic retries, response inspection and manual retry controls.',
      },
      {
        title: 'Maintenance and retention',
        description: 'Independent monitoring and alert controls, with configurable cleanup of historical check and response data.',
      },
    ],

    architecture: {
      description:
        'A Go web service serves the dashboard and API. The following flow handles scheduled checks, from creating durable work to committing the result.',
      steps: [
        { title: 'Go scheduler', description: 'Creates a job in PostgreSQL' },
        { title: 'Redis Streams', description: 'Distributes the job ID' },
        { title: 'Go workers', description: 'Claim the job and run the probe' },
        { title: 'PostgreSQL', description: 'Commits results and pending alerts' },
      ],
      note:
        'A separate webhook dispatcher reads pending events from PostgreSQL and sends alerts independently of the workers. The dashboard is built with HTML, CSS and JavaScript and embedded in the Go binary.',
    },

    sections: [
      {
        title: 'What happens when a worker fails?',
        paragraphs: [
          'A worker can lose its connection or stop before acknowledging a Redis message. I used PostgreSQL leases and generation checks to stop expired workers from saving stale results. Once a job completes, replaying its ID cannot create another persisted check or incident.',
          'To test this, I stopped a worker during a delayed check, let a second worker recover the job, then republished the same job ID.',
        ],
        metrics: [
          { value: '1', label: 'Check recorded' },
          { value: '1', label: 'Incident created' },
          { value: '1', label: 'Outage alert queued' },
          { value: '0', label: 'Jobs remaining' },
        ],
        metricNote:
          'Results from an isolated Docker Compose failover test. An interrupted check may still make a second HTTP request. Webhook delivery and retry behavior were tested separately.',
      },
      {
        title: 'Keeping alerts and incidents consistent',
        paragraphs: [
          'The check result, incident change and pending webhook event are committed in the same database transaction. This transactional outbox prevents an enabled alert from being lost between recording an incident and queuing its notification.',
          'Retries reuse the same event ID so a receiver can deduplicate delivery attempts. Database constraints also ensure there is at most one pending job and one open incident per monitor.',
        ],
      },
      {
        title: 'Deployment',
        paragraphs: [
          'The full distributed system runs locally with Docker Compose. The Render demo is a read-only workspace with recorded incidents and webhook deliveries, not a live monitoring service with Redis workers.',
          'Authentication, tenant isolation and coordination between multiple scheduler instances remain future work.',
        ],
      },
    ],
  },

  {
    id: 'sharpsight-marketplace',
    projectType: 'University capstone',

    overview:
      'A student marketplace for buying and selling furniture and household items, with integrated messaging, reservations and AI-assisted listing, pricing and furnishing tools.',

    motivation:
      'Students often need to buy or sell furniture quickly when moving between rentals. We wanted a marketplace designed around that experience, with tools that make it easier to create listings, find affordable items and arrange purchases.',

    contribution:
      'As Scrum Master and a full-stack developer, I helped plan sprints and coordinate the team. My main technical work focused on REST APIs, authentication, messaging, reservations, administration and connecting the backend to the frontend.',

    features: [
      {
        title: 'Marketplace listings',
        description: 'Create and manage listings, search by keyword and browse available items.',
      },
      {
        title: 'Messaging and reservations',
        description: 'Private buyer and seller conversations, with a 48-hour reservation window.',
      },
      {
        title: 'AI-assisted selling',
        description: 'Draft listing descriptions and receive pricing suggestions, with retail comparisons where supported by pricing data.',
      },
      {
        title: 'Furnish My Place',
        description: 'Personalized furnishing recommendations based on preferences and budget, matched to marketplace listings.',
      },
    ],

    architecture: {
      description:
        'We chose React and FastAPI so the frontend and backend could be developed and tested independently. A repository abstraction keeps business logic separate from data storage.',
      steps: [
        { title: 'React', description: 'TypeScript user interface' },
        { title: 'FastAPI', description: 'Authentication and REST APIs' },
        { title: 'Service layer', description: 'Marketplace and AI-assisted logic' },
        { title: 'PostgreSQL', description: 'Relational persistence' },
      ],
      note:
        'AI-assisted services are separated from core marketplace functionality. The application is containerized with Docker and deployed to Microsoft Azure through CI/CD pipelines.',
    },

    sections: [
      {
        title: 'Building the backend',
        paragraphs: [
          'I used an in-memory repository during early development so backend work could continue before database integration. This made it possible to test API contracts and connect the frontend without waiting for PostgreSQL.',
          'I implemented the messaging and reservation workflows, including conversation access checks and the 48-hour reservation rule. Administrative operations are also protected by server-side authorization.',
        ],
      },
      {
        title: 'Account security',
        paragraphs: [
          'The authentication system uses Argon2id password hashing, secure sessions, email verification and password recovery. Access to protected operations is checked on the server rather than relying on the frontend.',
          'Private conversations are restricted to their participants. End-to-end message encryption was designed as an additional privacy layer.',
        ],
      },
      {
        title: 'Testing and delivery',
        paragraphs: [
          'I used FastAPI’s Swagger interface to validate endpoints before connecting them to the application. Testing covered request validation, authorization, error handling and end-to-end marketplace workflows.',
          'Docker and CI/CD pipelines support consistent Azure deployments. As Scrum Master, I helped prioritize core marketplace functionality before introducing AI-assisted features and additional security capabilities.',
        ],
      },
    ],
  },

  {
    id: 'healthcare-camp',
    projectType: 'Mobile application',
    githubUrl: 'https://github.com/harbeerkehal/MediSync',

    overview:
      'A mobile application for healthcare camps in rural India that supports patient registration, clinical questionnaires, facial recognition and healthcare analytics.',

    motivation:
      'Healthcare camps need a practical way to register patients and collect clinical information. The application was designed to reduce paper-based record keeping while taking into account differences in literacy, digital familiarity and available infrastructure.',

    contribution:
      'I worked across the React Native interface, backend APIs and database integration. My contributions included patient registration, medical questionnaires, record retrieval and the services that support these workflows.',

    features: [
      {
        title: 'Patient registration',
        description: 'Register patients and access searchable records, medical histories and patient profiles.',
      },
      {
        title: 'Clinical questionnaires',
        description: 'Collect medical information through structured questionnaires during healthcare camps.',
      },
      {
        title: 'Facial recognition',
        description: 'Biometric functionality to support patient management workflows.',
      },
      {
        title: 'Accessibility and analytics',
        description: 'Text-to-speech, simplified navigation, visual cues and dashboards for exploring clinical data.',
      },
    ],

    architecture: {
      description:
        'The mobile client communicates with a Node.js and Express backend. YugabyteDB provides distributed relational storage, and protected services use JWT-based authentication.',
      steps: [
        { title: 'React Native', description: 'Mobile registration and records' },
        { title: 'REST API', description: 'Node.js and Express services' },
        { title: 'Validation', description: 'Authentication and clinical data rules' },
        { title: 'YugabyteDB', description: 'Distributed relational storage' },
      ],
      note:
        'Kubernetes was incorporated into the infrastructure design to support horizontal scaling. The project targeted future capacity for more than 100,000 users; that figure is a design target, not a verified production user count.',
    },

    sections: [
      {
        title: 'Designing for rural healthcare',
        paragraphs: [
          'Some users may have limited literacy or experience with mobile applications. Text-to-speech and recognizable visual cues help reduce reliance on written instructions, while simplified navigation makes the registration process easier to follow.',
          'Facial recognition was incorporated to support patient management as part of a broader effort to reduce barriers to using digital healthcare tools.',
        ],
      },
      {
        title: 'Managing clinical records',
        paragraphs: [
          'The registration and questionnaire workflows use supporting REST APIs to collect and retrieve patient information. Server-side authentication and database validation help maintain consistent records.',
          'The dashboard, searchable patient list and analytics views bring information together so clinical users can review records without relying on separate paper forms.',
        ],
      },
    ],
  },

  {
    id: 'river-club-poker',
    projectType: 'Independent web application',
    githubUrl: 'https://github.com/harbeerkehal/river-club-poker',
    demoUrl: 'https://river-club-poker.friday-felt.workers.dev/',

    overview:
      'A multiplayer Texas Hold’em application with private rooms, tournaments, computer opponents, voice chat and player statistics. Built and deployed on Cloudflare with a custom server-side game engine.',

    motivation:
      'I wanted to recreate the experience of playing poker with friends in a browser. The main engineering challenge was keeping the game state consistent while several players act on the same table, without exposing information that should remain private.',

    contribution:
      'I designed and developed the application independently, including the React interface, game engine, database, authentication and communication features. I tested the game with players, incorporated their feedback and handled cloud deployment.',

    features: [
      {
        title: 'Multiplayer and tournaments',
        description: 'Private rooms for 2 to 9 players, configurable blind increases and elimination standings.',
      },
      {
        title: 'Custom poker engine',
        description: 'Betting rounds, all-ins, side pots, split pots and server-side game-state validation.',
      },
      {
        title: 'Computer opponents and practice',
        description: 'Three bot difficulty levels using simulations, probability and opponent modeling, plus coaching and tutorials.',
      },
      {
        title: 'Social features and statistics',
        description: 'Voice chat, messaging, friend groups, leaderboards, performance graphs and saved hand replays.',
      },
    ],

    architecture: {
      description:
        'The React frontend sends gameplay and account requests to Cloudflare Workers. The server owns the game state, while D1 stores application records.',
      steps: [
        { title: 'React', description: 'Table, practice and account interface' },
        { title: 'Cloudflare Workers', description: 'HTTP API and server-side checks' },
        { title: 'Game engine', description: 'Authoritative game state and rules' },
        { title: 'D1 / SQLite', description: 'Persistent application data' },
      ],
      note:
        'Voice traffic follows a separate WebSocket relay through Cloudflare Durable Objects. The database contains 17 tables across seven SQL migrations. Deployment uses Wrangler.',
    },

    sections: [
      {
        title: 'Keeping game state consistent',
        paragraphs: [
          'Two players may attempt an action against the same game state. I used optimistic concurrency control alongside server-side rule validation to prevent conflicting updates from overwriting each other.',
          'Side pots, split pots and all-in scenarios also required careful handling to keep chip balances correct. The server filters responses so players only receive the private information they are entitled to see.',
        ],
      },
      {
        title: 'Testing the game engine',
        paragraphs: [
          'I used the Node.js test runner and integration tests to exercise the game engine, then ran randomized simulations to validate chip conservation and game correctness across different table scenarios.',
        ],
        metrics: [
          { value: '35', label: 'Automated tests' },
          { value: '6', label: 'Integration suites' },
          { value: '800', label: 'Simulated poker tables' },
        ],
      },
      {
        title: 'Privacy and deployment',
        paragraphs: [
          'Accounts use Argon2id password hashing, secure session cookies and the Web Crypto API. I also built a WebSocket voice relay to avoid directly exposing players’ network addresses to each other.',
          'The completed application is hosted on Cloudflare. Future improvements include server-pushed gameplay synchronization, automated browser testing and scalability benchmarking.',
        ],
      },
    ],
  },
];
