export type Metric = {
  value: string
  label: string
  detail: string
}

export type Project = {
  id: string
  title: string
  category: string
  summary: string
  challenge: string
  approach: string
  outcome: string
  metric?: Metric
  stack: string[]
  accent: 'archive' | 'search' | 'automation' | 'compliance' | 'learning' | 'customer-experience'
}

export const profile = {
  name: 'Deependra Singh',
  role: 'Senior Software Engineer',
  specialization: 'Java, Python, and AI/ML',
  location: 'Delhi NCR, India',
  email: 'dschinku@gmail.com',
  phone: '+91 9667309540',
  linkedin: 'https://www.linkedin.com/in/deependra-singh-192b36239',
  github: 'https://github.com/er-deepdev',
  resume: `${import.meta.env.BASE_URL}Deependra_Singh_Resume.pdf`,
}

export const education = {
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  institution: 'Accurate Institute of Management and Technology',
  location: 'Greater Noida',
  period: 'July 2019 – July 2023',
}

export const navItems = [
  { label: 'Overview', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Journey', to: '/journey' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Contact', to: '/contact' },
]

const measuredOutcomes = {
  archival: {
    value: '30%',
    label: 'better query performance',
    detail: 'After separating active and historical supply-chain data.',
  },
  matching: {
    value: '35%',
    label: 'lower matching latency',
    detail: 'For AML name screening after Apache Solr tuning.',
  },
  screening: {
    value: '1–10M',
    label: 'records per screening dataset',
    detail: 'Approximate scale for batch and delta workflows in UAT and production.',
  },
  batchProcessing: {
    value: '30%',
    label: 'less batch and delta processing time',
    detail: 'Using multithreaded screening workflows built with Java ExecutorService.',
  },
  reporting: {
    value: '25%',
    label: 'less report processing and refresh time',
    detail: 'After optimizing Tableau, Power BI, and database workloads.',
  },
  dueDiligence: {
    value: '20%',
    label: 'less CDD computation time',
    detail: 'Using Redis caching and SQL tuning for customer due diligence.',
  },
} satisfies Record<string, Metric>

export const metrics = [
  measuredOutcomes.archival,
  measuredOutcomes.matching,
  measuredOutcomes.screening,
  measuredOutcomes.reporting,
]

export const focusAreas = [
  {
    number: '01',
    title: 'System architecture',
    description:
      'Translate functional specifications into technical specifications, high-level designs, and low-level designs.',
  },
  {
    number: '02',
    title: 'Performance engineering',
    description:
      'Tune SQL and search, use caching where it helps, and parallelize high-volume processing in Java.',
  },
  {
    number: '03',
    title: 'AI/ML',
    description:
      'Train and evaluate Python matching models and integrate AI into screening, learning, and customer support workflows.',
  },
  {
    number: '04',
    title: 'Engineering delivery',
    description:
      'Prioritize engineering tasks, track releases, and support testing, deployment, and production troubleshooting.',
  },
]

export const projects: Project[] = [
  {
    id: 'historical-data-architecture',
    title: 'Historical data migration and archival architecture',
    category: 'Data architecture',
    summary:
      'Separated active and historical data for enterprise supply-chain planning.',
    challenge:
      'Keep active planning queries performant as historical datasets grow.',
    approach:
      'Designed the archival and migration structure, managed schema changes with Flyway, and used Python with pandas and NumPy to validate and reconcile data. Tuned SQL and indexes in SQL Server and PostgreSQL.',
    outcome:
      'Improved query performance by 30% after separating current and historical datasets.',
    metric: measuredOutcomes.archival,
    stack: ['SQL Server', 'PostgreSQL', 'Flyway', 'Python', 'pandas', 'NumPy'],
    accent: 'archive',
  },
  {
    id: 'aml-screening-engine',
    title: 'High-volume AML name-screening engine',
    category: 'Search and AI',
    summary:
      'Built name-screening workflows that combined Apache Solr search, Python re-ranking models, and rule-based matching.',
    challenge:
      'Screen datasets of roughly 1–10 million records while improving match accuracy and performance.',
    approach:
      'Trained, tuned, and evaluated Python re-ranking and matching models with scikit-learn. Built a Spring Boot gRPC integration that called the Python model service and combined model scores with rules. Used Java ExecutorService for batch and delta screening.',
    outcome:
      'Apache Solr tuning lowered matching latency by 35%. Multithreaded batch and delta workflows cut processing time by 30% on screening datasets of roughly 1–10 million records in UAT and production.',
    metric: measuredOutcomes.matching,
    stack: ['Java', 'Python', 'Apache Solr', 'gRPC', 'Spring Boot', 'scikit-learn'],
    accent: 'search',
  },
  {
    id: 'reporting-automation',
    title: 'Reporting workflow automation',
    category: 'Automation',
    summary:
      'Automated report calculations and generation with validation and webhook status updates.',
    challenge:
      'Automate report generation, surface job status, and reduce processing and refresh times.',
    approach:
      'Built backend jobs with validation and webhook notifications for real-time status updates. Optimized Tableau and Power BI reporting and the database processes behind it.',
    outcome:
      'Reduced report processing and refresh time by 25% through reporting and database optimization. Webhooks exposed report job status as work progressed.',
    metric: measuredOutcomes.reporting,
    stack: ['Java', 'Spring Boot', 'Webhooks', 'Tableau', 'Power BI'],
    accent: 'automation',
  },
  {
    id: 'compliance-workflow',
    title: 'Customer due diligence and AML case management',
    category: 'Compliance systems',
    summary:
      'Built customer due diligence, customer risk profiling, and suspicious transaction and activity reporting workflows.',
    challenge:
      'Support due diligence calculations and risk profiling alongside AML case management.',
    approach:
      'Implemented case management with suspicious transaction report (STR) and suspicious activity report (SAR) workflows. Optimized customer due diligence calculations with Redis caching and SQL tuning.',
    outcome:
      'Reduced customer due diligence computation time by 20%.',
    metric: measuredOutcomes.dueDiligence,
    stack: ['Redis', 'SQL'],
    accent: 'compliance',
  },
  {
    id: 'ai-learning-assistant',
    title: 'AI support and soft-skills training',
    category: 'Learning platforms',
    summary:
      'Built an AI support chatbot and integrated models for soft-skills training on a learning platform.',
    challenge:
      'Add AI-assisted support and soft-skills training to the learning platform.',
    approach:
      'Built a support chatbot for learner questions and integrated AI/ML models into soft-skills training workflows.',
    outcome:
      'Delivered chatbot support and AI-assisted soft-skills training within the platform.',
    stack: ['AI chatbots', 'Model integration'],
    accent: 'learning',
  },
  {
    id: 'customer-experience-automation',
    title: 'Intent classification and automated replies',
    category: 'Customer experience',
    summary:
      'Integrated social-media APIs with AI models to classify message intent and generate replies.',
    challenge:
      'Handle incoming messages from external social channels within a customer-experience platform.',
    approach:
      'Integrated external social-media APIs and used prompt engineering with AI/ML models for intent classification and reply generation.',
    outcome:
      'The platform could classify incoming message intent and generate automated replies.',
    stack: ['Social-media APIs', 'Prompt engineering', 'Intent classification'],
    accent: 'customer-experience',
  },
]

const scaExperience = {
  company: 'SCA Technologies',
  role: 'Senior Software Engineer',
  location: 'Gurugram, Haryana',
  period: 'May 2026 – October 2026',
  summary:
    'Built full-stack supply-chain planning applications, including REST APIs, Ember.js interfaces, database migrations, and reporting.',
  highlights: [
    'Translated business requirements into technical designs and developed planning workflows with Java, Spring Boot, and Ember.js.',
    'Designed a historical data migration and archival architecture that improved query performance by 30%. Validated and reconciled migrated data with Python, pandas, and NumPy.',
    'Tuned SQL queries, stored procedures, views, functions, and indexes in SQL Server and PostgreSQL. Managed database upgrades and migrations with Flyway.',
    'Built automated report calculation and generation jobs with validation and webhook status updates.',
    'Reduced report processing and refresh time by 25% by optimizing Tableau, Power BI, and database workloads. Used Redis for caching and Apache Spark for high-volume processing.',
    'Supported controlled releases with Jenkins and CI/CD, along with user acceptance testing, production troubleshooting, and root-cause analysis.',
  ],
  stack: [
    'Java',
    'Spring Boot',
    'Python',
    'Ember.js',
    'SQL Server',
    'PostgreSQL',
    'Flyway',
    'Redis',
    'Apache Spark',
    'Tableau',
    'Power BI',
    'Jenkins',
  ],
}

const menteExperience = {
  company: 'Mente Consultancies',
  role: 'Software Engineer',
  location: 'New Delhi',
  period: 'August 2024 – April 2026',
  summary:
    'Built enterprise applications for AML, compliance, learning, and customer experience using Java, Spring Boot, Python (Django), Angular, and React.',
  highlights: [
    'Converted functional specifications into technical specifications and high-level and low-level designs. Built REST and SOAP APIs and contributed to architecture and schema design.',
    'Built name and sanctions screening, customer due diligence (CDD), customer risk profiling, and case management for suspicious transaction and activity reporting.',
    'Trained, tuned, and evaluated Python matching and re-ranking models with scikit-learn. Built a Spring Boot gRPC integration that combined Python model scores with rule-based matching.',
    'Reduced batch and delta processing time by 30% using Java ExecutorService for screening datasets of roughly 1–10 million records in UAT and production.',
    'Reduced matching latency by 35% through Apache Solr tuning and cut CDD computation time by 20% with Redis caching and SQL tuning.',
    'Implemented event-driven workflows with Apache Kafka and RabbitMQ. Built an AI support chatbot, integrated models for soft-skills training, and connected social-media APIs to AI intent classification and automated replies.',
    'Coordinated engineering tasks and tracked release schedules. Managed Linux deployments with Nginx and supported UAT, root-cause analysis, and production debugging.',
  ],
  stack: [
    'Java',
    'Spring Boot',
    'Python',
    'Django',
    'scikit-learn',
    'gRPC',
    'Angular',
    'React',
    'Apache Solr',
    'Apache Kafka',
    'RabbitMQ',
    'Redis',
  ],
}

export const experiences = [scaExperience, menteExperience]

type JourneyStage = {
  id: 'education' | 'mente' | 'sca'
  navLabel: string
  period: string
  location: string
  title: string
  subtitle: string
  summary: string
  milestones?: { title: string; description: string }[]
  outcomes?: Metric[]
}

export const journey: JourneyStage[] = [
  {
    id: 'education',
    navLabel: 'Education',
    period: education.period,
    location: education.location,
    title: education.degree,
    subtitle: education.institution,
    summary: 'My degree laid the groundwork for designing software, working with data, and understanding how systems behave as workloads grow.',
  },
  {
    id: 'mente',
    navLabel: menteExperience.company,
    period: menteExperience.period,
    location: menteExperience.location,
    title: menteExperience.company,
    subtitle: menteExperience.role,
    summary: 'I designed and built software for anti-money laundering (AML), compliance, learning, and customer-experience platforms.',
    milestones: [
      {
        title: 'Translate requirements into designs',
        description: 'I turned functional specifications into technical specifications and high-level and low-level designs. I also contributed to API and database schema design.',
      },
      {
        title: 'Build compliance workflows',
        description: 'I developed name and sanctions screening, customer due diligence, customer risk profiling, and case management for suspicious transaction and activity reporting.',
      },
      {
        title: 'Scale name screening',
        description: 'I tuned Apache Solr, trained and evaluated Python re-ranking and matching models, and connected them to Spring Boot over gRPC. I used Java ExecutorService to parallelize batch and delta screening.',
      },
      {
        title: 'Integrate AI/ML into products',
        description: 'I built a chatbot for a learning platform, integrated models for soft-skills training, and connected social-media APIs to intent classification and automated replies.',
      },
      {
        title: 'Support releases and production',
        description: 'I implemented event-driven workflows with Apache Kafka and RabbitMQ, coordinated engineering tasks, and managed Linux deployments with Nginx.',
      },
    ],
    outcomes: [measuredOutcomes.matching, measuredOutcomes.screening, measuredOutcomes.batchProcessing, measuredOutcomes.dueDiligence],
  },
  {
    id: 'sca',
    navLabel: scaExperience.company,
    period: scaExperience.period,
    location: scaExperience.location,
    title: scaExperience.company,
    subtitle: scaExperience.role,
    summary: 'I built full-stack supply-chain planning features and improved the database and reporting workflows that supported them.',
    milestones: [
      {
        title: 'Build planning features',
        description: 'I translated business requirements into technical designs and developed REST APIs and Ember.js interfaces with Java and Spring Boot.',
      },
      {
        title: 'Separate active and historical data',
        description: 'I designed the archival architecture, managed database changes with Flyway, and used Python, pandas, and NumPy to validate and reconcile migrated data.',
      },
      {
        title: 'Automate and optimize reporting',
        description: 'I built report calculation and generation jobs with validation and webhook status updates. I optimized Tableau, Power BI, and their underlying database workloads.',
      },
      {
        title: 'Support releases and troubleshoot performance',
        description: 'I supported controlled releases with Jenkins and CI/CD, user acceptance testing, and root-cause analysis for production issues.',
      },
    ],
    outcomes: [measuredOutcomes.archival, measuredOutcomes.reporting],
  },
]

export const skillGroups = [
  {
    index: '01',
    title: 'Languages',
    description: 'Java and Python for backend and data work, with SQL and TypeScript across the stack.',
    skills: ['Java', 'Python', 'SQL', 'TypeScript', 'JavaScript', 'C', 'C++'],
  },
  {
    index: '02',
    title: 'Backend and APIs',
    description: 'Java and Python services with REST, SOAP, and gRPC integrations.',
    skills: [
      'Spring Boot',
      'Django',
      'FastAPI',
      'REST APIs',
      'SOAP',
      'gRPC',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'jOOQ',
      'Node.js',
      'Express.js',
    ],
  },
  {
    index: '03',
    title: 'Frontend',
    description: 'Enterprise application interfaces built with Angular, React, and Ember.js.',
    skills: [
      'React',
      'Angular',
      'AngularJS',
      'Ember.js',
      'Redux',
      'NgRx',
      'PrimeNG',
      'Angular Material',
      'Tailwind CSS',
      'Material UI',
    ],
  },
  {
    index: '04',
    title: 'Data and search',
    description: 'Operational databases, caching, search, migration, and performance.',
    skills: [
      'PostgreSQL',
      'SQL Server',
      'MySQL',
      'MongoDB',
      'Redis',
      'Apache Solr',
      'Flyway',
      'Query tuning',
      'Full-text and fuzzy search',
      'Apache Spark',
      'Tableau',
      'Power BI',
    ],
  },
  {
    index: '05',
    title: 'Architecture and messaging',
    description: 'Patterns for scalable, asynchronous, and distributed workloads.',
    skills: [
      'Microservices',
      'System design',
      'Event-driven architecture',
      'Apache Kafka',
      'RabbitMQ',
      'Java ExecutorService',
      'Multithreading and concurrency',
      'Asynchronous processing',
      'High-level and low-level design',
    ],
  },
  {
    index: '06',
    title: 'Cloud and delivery',
    description: 'Tooling for repeatable builds, releases, environments, and operations.',
    skills: [
      'AWS',
      'Azure',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'GitLab CI',
      'Linux',
      'Nginx',
      'Git',
      'Maven',
      'JUnit',
    ],
  },
  {
    index: '07',
    title: 'AI/ML',
    description: 'Training, tuning, evaluating, and integrating models in enterprise applications.',
    skills: [
      'scikit-learn',
      'pandas',
      'NumPy',
      'Model training and evaluation',
      'Model re-ranking',
      'Prompt engineering',
      'Intent classification',
      'AI chatbots',
    ],
  },
]
