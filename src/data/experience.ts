export interface ExperienceRole {
  id: string;
  title: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface ImpactMetric {
  value: string;
  description: string;
}

export const employer = {
  name: 'Ontario Public Service',
  branch: 'Transfer Payment Ontario',
  ministry: 'Ministry of Public and Business Service Delivery and Procurement',
  location: 'Toronto, ON',
};

export const experience: ExperienceRole[] = [
  {
    id: 'application-program-analyst-2025',

    title: 'Application Program Analyst (Co-op)',

    period: 'May 2025 — September 2026',

    description:
      'Developed enterprise applications, engineered data migration workflows and automated deployment and server monitoring processes. Contributed to improved production reliability through software testing, release support and proactive error detection.',

    technologies: [
      'Angular',
      'Java',
      'Spring Boot',
      'PowerShell',
      'SQL',
      'Power BI',
      'Quality Assurance'
    ],
  },

  {
    id: 'application-program-analyst-2024',

    title: 'Application Program Analyst (Co-op)',

    period: 'May 2024 — September 2024',

    description:
      'Enhanced full-stack functionality for RAISE and Experience Ontario, while building automated error-processing and AI-assisted troubleshooting tools to improve operational efficiency.',

    technologies: [
      'Full-stack Development',
      'Process Automation',
      'Oracle Siebel CRM',
      'Power Automate'
    ],
  },
];

export const professionalImpact: ImpactMetric[] = [
  {
    value: '~20%',
    description: 'Faster end-to-end deployments at Transfer Payment Ontario',
  },
  {
    value: '~650',
    description: 'Healthcare facilities supported through data migration',
  },
  {
    value: '~4,300',
    description: 'Entrepreneurs, festivals and events supported across applications',
  },
  {
    value: '~67%',
    description: 'Reduction in production rollbacks during the 2025-26 fiscal year at Transfer Payment Ontario',
  },
];