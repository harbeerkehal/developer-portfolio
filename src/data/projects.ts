export interface ProjectScreenshot {
  src: string;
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

    image: '/images/projects/sharpsight.png',

    imageAlt:
      'SharpSight Student Marketplace application interface',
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
        src: '/images/projects/healthcareApp/analytics.png',
        alt: 'Healthcare analytics showing symptom distribution and medical history',
        label: 'Analytics',
      },
      {
        src: '/images/projects/healthcareApp/dashboard.png',
        alt: 'Healthcare application dashboard with patient statistics and quick actions',
        label: 'Dashboard',
      },
      {
        src: '/images/projects/healthcareApp/patient-profile.png',
        alt: 'Patient profile displaying demonstration clinical records',
        label: 'Patient Management',
      },
    ],
  },
];