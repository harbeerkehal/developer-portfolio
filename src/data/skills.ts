export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    number: '01',
    title: 'Languages',

    skills: [
      'Java',
      'Python',
      'JavaScript / TypeScript',
      'SQL',
      'C# / C++',
      'PowerShell / Bash',
      'HTML / CSS',
    ],
  },

  {
    id: 'development',
    number: '02',
    title: 'Application Development',

    skills: [
      'React / React Native',
      'Angular',
      'Spring Boot',
      'Node.js / Express.js',
      'FastAPI',
      'REST APIs',
    ],
  },

  {
    id: 'infrastructure',
    number: '03',
    title: 'Databases & Infrastructure',

    skills: [
      'PostgreSQL',
      'Oracle',
      'YugabyteDB',
      'Microsoft Azure',
      'AWS',
      'Docker / Kubernetes',
      'CI/CD',
    ],
  },

  {
    id: 'enterprise',
    number: '04',
    title: 'Enterprise Technologies',

    skills: [
      'Power Automate',
      'Power BI',
      'SharePoint',
      'Oracle Siebel CRM',
      'Microsoft Office 365'
    ],
  },

  {
    id: 'business-analysis',
    number: '05',
    title: 'Business Analysis',

    skills: [
      'Requirements Analysis',
      'Process Mapping',
      'Data Migration',
      'Process Automation',
      'Stakeholder Collaboration',
    ],
  },

  {
    id: 'quality-delivery',
    number: '06',
    title: 'Quality & Delivery',

    skills: [
      'Functional Testing',
      'Regression Testing',
      'API Testing',
      'Agile Scrum',
      'Release Management',
      'Git / GitHub',
      'Jira / Maven',
    ],
  },
];

export const professionalSkills: string[] = [
  'Leadership',
  'Communication',
  'Problem Solving',
  'Critical Thinking',
  'Team Collaboration',
  'Adaptability',
  'Time Management',
  'Attention to Detail',
  'Stakeholder Management',
  'Decision Making',
];