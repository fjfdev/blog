// All the copy on the page lives in this file.
// Edit the text here; the components only take care of layout.

export type Capability = {
  title: string;
  summary: string;
  skills: string[];
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  url: string;
  image: { src: string; alt: string; width: number; height: number };
};

export type Achievement = {
  title: string;
  context?: string; // e.g. company, client or year
  description: string;
  metric?: string; // a short highlight, e.g. "-40% load time"
};

export const profile = {
  name: 'Francisco Javier Fernández',
  shortName: 'fjfdev',
  role: 'Software Engineer · Web & Cloud',
  siteUrl: 'https://fjfdev.com',
  email: 'hi@fjfdev.com',
  linkedin: 'https://www.linkedin.com/in/fcojavierfernandezr',

  hero: {
    headline: 'I build reliable web software that helps businesses move faster.',
    intro:
      "Hi, I'm Francisco Javier — a software engineer with more than twelve years of experience across the web stack, from the interfaces people use to the infrastructure they run on.",
  },

  highlights: [
    { value: '12+', label: 'years building for the web' },
    { value: 'End-to-end', label: 'from interface to infrastructure' },
    { value: 'DevOps', label: 'mindset in every project' },
  ],

  about: [
    'My work has always centred on the web, in all of its layers. Because the web changes so quickly, I have made a habit of moving comfortably between contexts — a new codebase, a new team, a new set of tools — and of embracing change instead of resisting it.',
    'I care about building things properly: following good practices, keeping code easy to change, and thinking early about how software will be deployed, observed and maintained. I enjoy working in environments where innovation matters and where technology is treated as an investment, not a cost.',
  ],

  value: [
    {
      title: 'End-to-end ownership',
      description:
        'From the first conversation about a problem to watching the solution run in production. I take care of the whole path, not just my part of it.',
    },
    {
      title: 'Quality that compounds',
      description: 'Typed, tested and reviewed code. Small, steady investments that keep a product fast to change years after the first release.',
    },
    {
      title: 'A DevOps mindset',
      description: 'I build with deployment, monitoring and maintenance in mind, and I automate whatever slows the team down.',
    },
    {
      title: 'Clear communication',
      description: 'I translate between business and technology, give honest estimates and raise risks early — no surprises at the end.',
    },
  ],

  process: [
    {
      step: '01',
      title: 'Understand',
      description:
        'We start with the goal and the constraints. I ask questions until the problem is clear, then propose the simplest path that works.',
    },
    {
      step: '02',
      title: 'Build',
      description: 'Short iterations with visible progress. You see working software early and often, so we can adjust direction cheaply.',
    },
    {
      step: '03',
      title: 'Deliver & support',
      description: 'Automated deployments, documentation and a clean handover — or ongoing support, if you need it.',
    },
  ],

  // Areas of expertise, deliberately described without naming specific tools.
  expertise: [
    {
      title: 'Frontend & user experience',
      summary: 'Interfaces that are fast, accessible and easy to evolve as the product grows.',
      skills: ['Component architecture and design systems', 'Responsive, accessible layouts', 'State management and performance tuning'],
    },
    {
      title: 'Backend & APIs',
      summary: 'Services with a clear structure, secure by default and ready to scale.',
      skills: ['API design and third-party integrations', 'Business logic and background processing', 'Authentication and security good practices'],
    },
    {
      title: 'Data',
      summary: 'Data models that reflect the business and stay healthy as it grows.',
      skills: ['Relational and document data modelling', 'Query performance and indexing', 'Safe, repeatable schema migrations'],
    },
    {
      title: 'Cloud & infrastructure',
      summary: 'Environments that are reproducible, observable and mindful of cost.',
      skills: ['Containerised, consistent environments', 'Cloud deployment and infrastructure', 'Monitoring, logging and alerting'],
    },
    {
      title: 'Automation & delivery',
      summary: 'A path from commit to production that is quick, predictable and uneventful.',
      skills: ['Continuous integration and delivery pipelines', 'Release and environment automation', 'Developer tooling that removes friction'],
    },
    {
      title: 'Quality & maintainability',
      summary: 'Codebases that teams are still happy to work in years later.',
      skills: ['Automated testing strategy', 'Code review and shared standards', 'Refactoring legacy code safely'],
    },
    {
      title: 'AI & agentic development',
      summary:
        'I work with AI coding agents every day: they take on well-scoped tasks while I steer the design and review every change, so delivery gets faster without lowering the bar on quality.',
      skills: [
        'Agent-assisted development in a reviewed, test-driven workflow',
        'Giving agents the right context, scope and guardrails',
        'Helping teams adopt agentic workflows safely and productively',
      ],
    },
  ] satisfies Capability[],

  // Products I have built. Screenshots live in public/images/projects.
  projects: [
    {
      name: 'pairdevo',
      tagline: 'Real-time code sharing, free and without an account.',
      description:
        'A collaborative code editor that runs in the browser. Create a project, share the link, and everyone who opens it can edit the same code live. Handy for pair programming, interviews and quick debugging sessions.',
      highlights: [
        'Live editing for everyone with the link',
        'Syntax highlighting for 12 languages',
        'No sign-up, and projects are deleted after 24 hours',
      ],
      url: 'https://www.pairdevo.com',
      image: {
        src: '/images/projects/pairdevo.jpg',
        alt: 'pairdevo home page, with the headline “Share code in real time for free” next to a shared code editor',
        width: 1024,
        height: 768,
      },
    },
  ] satisfies Project[],

  // Add achievements here. The section and its menu link appear automatically
  // as soon as this list has at least one entry.
  achievements: [] as Achievement[],

  contact: {
    title: 'Have a project or a role in mind?',
    description:
      "Whether you need an extra pair of hands, a technical lead for a new product or someone to put an existing one back on track, I'd be glad to hear about it.",
  },
};
