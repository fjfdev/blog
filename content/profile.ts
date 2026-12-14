// All the copy on the page lives in this file.
// Edit the text here; the components only take care of layout.

export type Technology = {
  name: string;
  description: string;
};

export type TechGroup = {
  title: string;
  items: Technology[];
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

  stack: [
    {
      title: 'Frontend',
      items: [
        {
          name: 'TypeScript',
          description:
            "My default language. I use the type system to make intent explicit and refactoring safe — it's documentation that can't go stale.",
        },
        {
          name: 'JavaScript',
          description:
            'Where I started and still the backbone of everything I ship for the web. I know its quirks well enough to stay clear of them.',
        },
        {
          name: 'React',
          description:
            'My first choice for interfaces. I focus on component design that stays readable as the product grows, and on keeping state where it belongs.',
        },
        {
          name: 'Angular',
          description: 'Experience with large, structured applications: modules, RxJS and dependency injection in codebases built to last for years.',
        },
        {
          name: 'HTML & CSS',
          description: 'The foundation I never skip — semantic markup, accessible defaults and layouts that hold up on any screen.',
        },
      ],
    },
    {
      title: 'Backend & data',
      items: [
        {
          name: 'Node.js',
          description: 'APIs, background workers and tooling. A great fit for teams that want a single language across the whole stack.',
        },
        {
          name: 'Python',
          description: 'Automation, scripting and data tasks — what I reach for when something needs to be done quickly and reliably.',
        },
        {
          name: 'PostgreSQL',
          description: 'My default for relational data: careful schema design, sensible indexes and migrations that never wake anyone up at night.',
        },
        {
          name: 'MongoDB',
          description: 'For document-shaped data and fast-moving schemas, designed around real access patterns from day one.',
        },
      ],
    },
    {
      title: 'Cloud & DevOps',
      items: [
        {
          name: 'Docker',
          description: 'Every project I work on runs the same way on a laptop as it does in production. Containers are how I get there.',
        },
        {
          name: 'AWS',
          description: 'Deploying and running workloads in the cloud, with cost, security and reliability considered from the start.',
        },
        {
          name: 'Rancher',
          description: 'Managing containerised services in production: deployments, scaling and keeping environments consistent.',
        },
      ],
    },
    {
      title: 'Quality & tooling',
      items: [
        {
          name: 'Jest',
          description: 'Tests are part of the feature, not an afterthought. I write them so the team can ship with confidence.',
        },
        {
          name: 'ESLint & Prettier',
          description: 'Automated consistency, so code reviews can focus on what really matters: design and behaviour.',
        },
      ],
    },
  ] satisfies TechGroup[],

  // Add achievements here. The section and its menu link appear automatically
  // as soon as this list has at least one entry.
  achievements: [] as Achievement[],

  contact: {
    title: 'Have a project or a role in mind?',
    description:
      "Whether you need an extra pair of hands, a technical lead for a new product or someone to put an existing one back on track, I'd be glad to hear about it.",
  },
};
