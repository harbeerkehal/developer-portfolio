export interface ProjectDetailSection {
  number: string;
  label: string;
  title: string;
  paragraphs: string[];
}

export interface ProjectDetail {
  id: string;
  projectType: string;
  overview: string;
  sections: ProjectDetailSection[];
  githubUrl?: string;
  demoUrl?: string;
}

export const projectDetails: ProjectDetail[] = [
  {
  id: 'sharpsight-marketplace',

  /*Url private for now*/
  /*githubUrl: 'https://github.com/',*/
  projectType: 'University Capstone',

  overview:
    'A full-stack student marketplace that combines traditional marketplace functionality with AI-assisted listing creation, intelligent pricing recommendations and personalized furnishing assistance. The platform is designed to simplify buying, selling and discovering affordable items within a university community.',

  sections: [
    {
      number: '01',
      label: 'Project Overview',
      title: 'The Problem.',

      paragraphs: [
        'University students frequently need affordable furniture, household items and other essentials, particularly when relocating or transitioning between academic years. Existing marketplaces are often broad in scope and require considerable time to discover relevant listings and determine fair prices.',

        'SharpSight was designed to address these challenges through a student-focused marketplace with integrated messaging, reservations and AI-assisted tools that simplify the buying and selling experience.',
      ],
    },

    {
      number: '02',
      label: 'Individual Contributions',
      title: 'My Role.',

      paragraphs: [
        'As Scrum Master and Full-Stack Developer, I contributed to requirements analysis, sprint planning, backlog prioritization and the coordination of development activities across the team.',

        'My primary technical responsibilities included designing and implementing REST APIs, developing authentication and authorization mechanisms, and integrating backend services with the existing frontend.',

        'I also contributed to technical design decisions, system integration, API validation and the iterative delivery of marketplace functionality.',
      ],
    },

    {
      number: '03',
      label: 'System Design',
      title: 'Architecture.',

      paragraphs: [
        'The application uses React and TypeScript for the frontend, Python with FastAPI for backend services, and PostgreSQL for relational data storage.',

        'A repository abstraction separates business logic from data persistence, allowing development to progress independently of database integration and improving the maintainability of backend services.',

        'The modular architecture separates marketplace functionality, authentication, messaging, reservations and AI-assisted services into distinct components.',
      ],
    },

    {
      number: '04',
      label: 'Application Functionality',
      title: 'Core Features.',

      paragraphs: [
        'The platform supports user registration, email verification, password recovery, product listing management, keyword-based search, private messaging and item reservations.',

        'A reservation system allows buyers to reserve items for a 48-hour period, while integrated messaging enables direct communication between buyers and sellers.',

        'Administrative functionality provides authorized users with tools to manage platform access and moderate marketplace activity.',
      ],
    },

    {
      number: '05',
      label: 'Artificial Intelligence',
      title: 'AI-Assisted Marketplace.',

      paragraphs: [
        'AI-assisted listing creation simplifies the selling process by generating draft listing descriptions from user-provided item information, reducing the effort required to create informative listings.',

        'Intelligent pricing recommendations help sellers determine reasonable asking prices based on item characteristics and available pricing information. Retail price comparisons provide additional context when supported by the pricing data source.',

        'The Furnish My Place agent provides personalized furnishing recommendations based on user requirements, preferences and budget. Generated furnishing plans are matched against available marketplace listings to help students discover suitable items.',
      ],
    },

    {
      number: '06',
      label: 'Security & Privacy',
      title: 'Secure by Design.',

      paragraphs: [
        'The authentication system incorporates Argon2id password hashing, secure session management, email verification and password recovery functionality.',

        'Server-side authorization checks restrict protected operations based on user permissions, ensuring that sensitive functionality cannot be accessed solely by manipulating the frontend.',

        'Private conversations are restricted to their participants, with end-to-end message encryption designed to provide an additional layer of privacy for buyer and seller communications.',
      ],
    },

    {
      number: '07',
      label: 'DevOps & Cloud Infrastructure',
      title: 'Deployment & Automation.',

      paragraphs: [
        'The application is containerized using Docker and deployed on Microsoft Azure, providing a consistent runtime environment and supporting cloud-based application delivery.',

        'CI/CD pipelines automate the software delivery process, reducing manual deployment steps and supporting the continuous integration and deployment of application updates.',

        'This infrastructure supports iterative development, consistent deployments and collaboration across multiple development branches.',
      ],
    },

    {
      number: '08',
      label: 'Quality Assurance',
      title: 'Testing & Integration.',

      paragraphs: [
        'REST API endpoints were independently validated using FastAPI’s interactive Swagger documentation before being integrated with the frontend. This helped isolate backend and frontend issues and made debugging more efficient.',

        'Testing focused on request validation, authentication, authorization, business rules, error handling and interactions between application components.',

        'An iterative testing approach supported the validation of individual features alongside end-to-end marketplace workflows throughout development.',
      ],
    },

    {
      number: '09',
      label: 'Project Management',
      title: 'Agile Delivery.',

      paragraphs: [
        'Development followed an Agile Scrum methodology, with requirements organized into epics and user stories and prioritized according to business value, technical dependencies and implementation complexity.',

        'The project progressed from essential marketplace functionality to AI-assisted enhancements and additional security capabilities, allowing the team to establish a functional foundation before introducing more complex features.',

        'As Scrum Master, I supported sprint coordination, progress tracking, backlog management and communication between team members to maintain alignment with project objectives.',
      ],
    },
  ],
},

  {
    id: 'healthcare-camp',

    projectType: 'Mobile Application',
    githubUrl: 'https://github.com/harbeerkehal/MediSync',

   overview:
    'A mobile healthcare application designed for medical camps in rural India, combining patient registration, clinical data collection, facial recognition and accessibility features to accommodate users with varying levels of literacy and digital experience.',

    sections: [
      {
        number: '01',
        label: 'Project Overview',
        title: 'The Problem.',

        paragraphs: [
            'Healthcare camps in rural and underserved communities in India face challenges related to patient record management, limited digital infrastructure and varying levels of literacy and technological familiarity.',

            'The application was designed to centralize patient registration, clinical data collection and medical record management while reducing reliance on manual, paper-based processes.',

            'Accessibility was a key design consideration, ensuring that the application could accommodate a diverse range of users and support healthcare delivery in resource-constrained environments.',
        ],
      },

      {
        number: '02',
        label: 'Individual Contributions',
        title: 'My Role.',

        paragraphs: [
          'Contributed to full-stack development across the mobile interface, backend services and database integration.',

          'Developed patient registration workflows, medical questionnaires, data retrieval functionality and supporting REST API services.',
        ],
      },

      {
        number: '03',
        label: 'System Design',
        title: 'Architecture.',

        paragraphs: [
          'The mobile frontend was developed using React Native, supported by Node.js and Express.js backend services.',

          'YugabyteDB was selected for distributed relational data storage, with Kubernetes incorporated into the infrastructure design to support scalability.',
        ],
      },

      {
        number: '04',
        label: 'Application Functionality',
        title: 'Core Features.',

        paragraphs: [
            'The application provides a central dashboard, patient registration, searchable patient records, medical questionnaires and analytical visualizations.',

            'Facial recognition was incorporated as a biometric capability to support patient management workflows.',

            'Clinical users can access patient profiles, medical histories and associated healthcare information through an integrated mobile interface.',
        ],
      },

      {
        number: '05',
        label: 'Security & Validation',
        title: 'Data Integrity.',

        paragraphs: [
          'The backend incorporates JWT-based authentication for protected services and database-level validation to maintain consistent patient records.',

          'The architecture was designed with future scalability in mind, targeting support for more than 100,000 users rather than representing an established production user count.',
        ],
      },
      {
        number: '06',
        label: 'Accessibility & Inclusive Design',
        title: 'Designing for Accessibility.',

        paragraphs: [
            'The application was designed for rural and underserved communities in India, where varying levels of literacy and digital familiarity can create barriers to healthcare technology adoption.',

            'Text-to-speech functionality, simplified navigation and recognizable visual cues were incorporated to make the application more accessible and reduce reliance on written instructions.',

            'Facial recognition and accessible workflows formed part of a broader effort to reduce barriers to interacting with digital healthcare systems.',
        ],
      },
    ],
  },
];