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
}

export const projects: Project[] = [
  {
    id: 'sharpsight-marketplace',

    number: '01',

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

    number: '02',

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
];
