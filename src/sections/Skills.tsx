import './Skills.css';

interface SkillGroup {
  title: string;
  items: string[];
}

interface SkillTrack {
  id: 'build' | 'operate' | 'deliver';
  title: string;
  groups: SkillGroup[];
}

const skillTracks: SkillTrack[] = [
  {
    id: 'build',
    title: 'Build',
    groups: [
      {
        title: 'Languages',
        items: [
          'Go', 'Java', 'Python', 'JavaScript', 'TypeScript',
          'SQL', 'C#', 'C++', 'PowerShell', 'Bash',
        ],
      },
      {
        title: 'Frontend & mobile',
        items: [
          'React', 'React Native', 'Angular', 'Expo', 'Vite',
          'HTML / CSS', 'SVG', 'Three.js', 'React Three Fiber', 'GSAP',
        ],
      },
      {
        title: 'Backend & APIs',
        items: [
          'FastAPI', 'Node.js', 'Express.js', 'Spring Boot',
          'REST APIs', 'WebSockets', 'Webhooks',
          'JWT', 'Argon2id', 'Web Crypto API', 'Access control',
          'Session management',
        ],
      },
    ],
  },

  {
    id: 'operate',
    title: 'Operate',
    groups: [
      {
        title: 'Data & messaging',
        items: [
          'PostgreSQL', 'Redis Streams', 'SQLite',
          'Cloudflare D1', 'Oracle', 'YugabyteDB',
          'SQL migrations', 'Relational data modeling',
        ],
      },
      {
        title: 'Cloud & infrastructure',
        items: [
          'Microsoft Azure', 'AWS', 'Cloudflare Workers',
          'Durable Objects', 'Render', 'Docker', 'Apache Tomcat',
          'Kubernetes', 'CI/CD', 'Git / GitHub', 'Maven', 'Wrangler',
        ],
      },
      {
        title: 'Systems engineering',
        items: [
          'Distributed systems', 'Job scheduling',
          'Worker failover', 'Concurrency control',
          'Transactional outbox', 'Idempotency & retries',
          'API monitoring', 'Health checks',
          'AI integration', 'Monte Carlo sims',
        ],
      },
    ],
  },

  {
    id: 'deliver',
    title: 'Deliver',
    groups: [
      {
        title: 'Enterprise technologies',
        items: [
          'Power Automate', 'Power BI', 'SharePoint',
          'Oracle Siebel CRM', 'Microsoft 365',
        ],
      },
      {
        title: 'Business analysis',
        items: [
          'Requirements analysis', 'Process mapping', 'Data migration',
          'Process automation', 'Stakeholder liaison',
          'User stories', 'Rule validation', 'Data validation',
          'Process improvement', 'Backlog prioritization',
        ],
      },
      {
        title: 'Quality & delivery',
        items: [
          'Functional testing', 'Regression testing', 'API testing',
          'Integration testing', 'Automated testing',
          'Randomized testing', 'Node.js Test Runner', 'Agile Scrum',
          'Release management', 'Jira', 'Test case design', 'Defect tracking',
          'End-to-end testing', 'Swagger / OpenAPI', 'Sprint planning',
          'Release validation',
        ],
      },
    ],
  },
];

const professionalSkills = [
  'Leadership',
  'Communication',
  'Problem solving',
  'Critical thinking',
  'Team collaboration',
  'Adaptability',
  'Time management',
  'Attention to detail',
  'Stakeholder management',
  'Decision making',
];

function Skills() {
  return (
    <section
      id="skills"
      className="section section-light skills"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <header className="skills-header">
          <h2 id="skills-title">Skills &amp; Technologies</h2>
        </header>

        <div className="skills-lifecycle">
          {skillTracks.map((track) => (
            <div
              key={track.id}
              className={`skills-track skills-track--${track.id}`}
            >
              <h3 className="skills-track-heading">{track.title}</h3>

              <div className="skills-track-groups">
                {track.groups.map((group) => (
                  <div key={group.title} className="skills-group">
                    <h4>{group.title}</h4>

                    <ul
                      className="skills-list"
                      aria-label={group.title}
                    >
                      {group.items.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-professional">
          <h3>Professional skills</h3>

          <ul className="skills-professional-list" aria-label="Professional skills">
            {professionalSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;