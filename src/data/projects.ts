export interface ProjectScreenshot {
  src: string;
  previewSrc: string;
  alt: string;
  label: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  period: string;
  role: string;
  description: string;
  technologies: string[];
  image?: string;
  imageAlt?: string;
  screenshots?: ProjectScreenshot[];
  desktopScreenshots?: ProjectScreenshot[];
}

export const projects: Project[] = [
  {
    id: 'relay',
    number: '01',
    title: 'Relay - Distributed API Monitoring',
    category: 'Distributed Systems & Backend Development',
    period: '2026',
    role: 'Independent Full-Stack Developer',

    description:
      'An API monitoring platform with distributed Go workers, durable job scheduling, incident tracking and webhook alerts. Validated worker failover and duplicate prevention through crash and replay testing.',

    technologies: [
      'Go',
      'PostgreSQL',
      'Redis Streams',
      'JavaScript',
      'Docker',
      'Render',
    ],
    desktopScreenshots: [
      {
        src: '/images/projects/relay/dashboard-full.webp',
        previewSrc: '/images/projects/relay/dashboard-preview.webp',
        alt: 'Relay dashboard displaying endpoint availability, response times and incident counts',
        label: 'Monitoring dashboard',
      },
      {
        src: '/images/projects/relay/alerts-full.webp',
        previewSrc: '/images/projects/relay/alerts-preview.webp',
        alt: 'Relay webhook configuration and alert delivery history',
        label: 'Alert delivery',
      },
      {
        src: '/images/projects/relay/monitor-config-full.webp',
        previewSrc: '/images/projects/relay/monitor-config-preview.webp',
        alt: 'Relay monitor editor with endpoint, check interval and failure threshold settings',
        label: 'Monitor configuration',
      },
    ],
  },

  {
    id: 'sharpsight-marketplace',

    number: '02',

    title: 'SharpSight Student Marketplace',

    category: 'Full-Stack Development',

    period: '2026 — Present',

    role: 'Scrum Master & Full-Stack Developer',

    description:
      'An AI-enhanced student marketplace featuring intelligent listing creation, pricing recommendations, personalized furnishing assistance, integrated messaging and reservations.',

    technologies: [
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Docker',
      'Azure',
      'CI/CD'
    ],

    screenshots: [
      {
        src: '/images/projects/sharpsight/listing.webp',
        previewSrc: '/images/projects/sharpsight/listing-preview.webp',
        alt: 'SharpSight furniture listing details',
        label: 'Listing Details',
      },
      {
        src: '/images/projects/sharpsight/marketplace.webp',
        previewSrc: '/images/projects/sharpsight/marketplace-preview.webp',
        alt: 'SharpSight student marketplace browsing interface',
        label: 'Marketplace',
      },
      {
        src: '/images/projects/sharpsight/messages.webp',
        previewSrc: '/images/projects/sharpsight/messages-preview.webp',
        alt: 'SharpSight integrated messaging interface',
        label: 'Messaging',
      },
    ],
  },

  {
    id: 'healthcare-camp',

    number: '03',

    title: 'Healthcare Camp Mobile Application',

    category: 'Mobile & Backend Development',

    period: '2025',

    role: 'Full-Stack Developer',

    description:
      'An accessible mobile healthcare application designed for medical camps in rural India, supporting patient registration, biometric functionality, clinical data collection and healthcare analytics through scalable backend infrastructure.',

    technologies: [
      'React Native',
      'Node.js',
      'Express.js',
      'YugabyteDB',
      'Kubernetes',
      'JWT',
      'Biometrics'
    ],

    screenshots: [
      {
        src: '/images/projects/healthcareApp/analytics.webp',
        previewSrc: '/images/projects/healthcareApp/analytics-preview.webp',
        alt: 'Healthcare analytics showing symptom distribution and medical history',
        label: 'Analytics',
      },
      {
        src: '/images/projects/healthcareApp/dashboard.webp',
        previewSrc: '/images/projects/healthcareApp/dashboard-preview.webp',
        alt: 'Healthcare application dashboard with patient statistics and quick actions',
        label: 'Dashboard',
      },
      {
        src: '/images/projects/healthcareApp/patient-profile.webp',
        previewSrc: '/images/projects/healthcareApp/patient-profile-preview.webp',
        alt: 'Patient profile displaying demonstration clinical records',
        label: 'Patient Management',
      },
    ],
  },

  {
    id: 'river-club-poker',
    number: '04',
    title: 'River Club Poker',
    category: 'Full-Stack & Multiplayer Application Development',
    period: '2026',
    role: 'Independent Full-Stack Developer',

    description:
      'A multiplayer Texas Hold’em web application with a custom game engine, private rooms, tournaments, computer opponents, voice chat and player analytics, deployed on Cloudflare.',

    technologies: [
      'React',
      'JavaScript',
      'TypeScript',
      'Cloudflare Workers',
      'D1 / SQLite',
      'WebSockets',
    ],
    desktopScreenshots: [
      {
        src: '/images/projects/river-club-poker/gameplay-full.webp',
        previewSrc: '/images/projects/river-club-poker/gameplay-preview.webp',
        alt: 'River Club Poker table during an active hand with player controls and hand rankings',
        label: 'Gameplay',
      },
      {
        src: '/images/projects/river-club-poker/statistics-full.webp',
        previewSrc: '/images/projects/river-club-poker/statistics-preview.webp',
        alt: 'River Club Poker statistics dashboard with hand history and performance charts',
        label: 'Player statistics',
      },
      {
        src: '/images/projects/river-club-poker/practice-coach-full.webp',
        previewSrc: '/images/projects/river-club-poker/practice-coach-preview.webp',
        alt: 'River Club Poker practice coach displaying hand history and decision analysis',
        label: 'Practice coach',
      },
    ],
  },
];