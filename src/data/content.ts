import { asset } from '../asset'

export const profile = {
  name: 'Sujal Maiti',
  role: 'Backend Applied AI Engineer · Speaker · Builder',
  intro:
    "Hi 👋 I'm Sujal — a backend applied AI engineer building production-grade agentic systems, and writing about how to think when information is cheap.",
  location: 'Bengaluru, India',
  phone: '+91 8197908231',
  phoneHref: 'tel:+918197908231',
  linkedin: 'https://www.linkedin.com/in/sujal-maiti-a4931a190/',
  twitter: 'https://x.com/sujal_maiti',
  github: 'https://github.com/sujal111',
  githubUser: 'sujal111',
  hashnode: 'https://hashnode.com/@believer652',
  hashnodeBlog: 'https://sujal.hashnode.dev/',
  substack: 'https://sujalmaiti123456.substack.com/',
  substackProfile: 'https://substack.com/@sujalmaiti123456',
  site: 'https://sujalmaiti.dev',
}

export const pages = [
  { path: '/', label: 'Index' },
  { path: '/work', label: 'Work' },
  { path: '/opensource', label: 'Open source' },
  { path: '/writing', label: 'Writing' },
  { path: '/talks', label: 'Talks' },
] as const

export const taglineWords = ['agents.', 'evals.', 'craft.', 'community.', 'reliability.']

export type RichPart = string | { text: string; href: string; external?: boolean }

export const home = {
  greeting: 'Hey, I am Sujal',
  tagline: 'backend applied AI, agentic systems, and community. always building.',
  paragraphs: [
    [
      'I am a backend applied AI engineer. Currently, I am an SDE-2 at ',
      { text: 'AT&T', href: '/experience' },
      ', building production-grade agentic LLM systems and orchestration infrastructure. I work on centralized Document RAG services, LangGraph workflows, the DeepAgent Orchestrator, agent evaluation frameworks, and continual-memory systems.',
    ],
    [
      'Previously, as an SDE-1 at AT&T, I owned a data product that processed 1.4M+ customers a year as part of a $4B mobility promo initiative. Before that, I interned at Wells Fargo, and earlier I worked on research, Web3, and frontend systems.',
    ],
    [
      'I write on ',
      { text: "coder’s Newsletter", href: 'https://sujalmaiti123456.substack.com/', external: true },
      ' and ',
      { text: 'Hashnode', href: 'https://sujal.hashnode.dev/', external: true },
      ', speak at React meetups, and help organise communities including ',
      { text: 'MOSAIC', href: '/community' },
      ' under The Technology Tribe and React Kolkata.',
    ],
    [
      'I build ',
      { text: 'side projects', href: '/projects' },
      ' around agents, workflows, and production reliability. Some take off, some don’t, but building them is always fun.',
    ],
    [
      'In 2026 I spent a lot of time on agent reliability, evaluations, software factories, inference engineering, and the difference between retrieving information and actually understanding it. That year is written up in ',
      {
        text: 'The Art of Drawing Insights from Information',
        href: 'https://sujalmaiti123456.substack.com/p/the-art-of-drawing-insights-from',
        external: true,
      },
      '.',
    ],
  ] as RichPart[][],
}

export const exploreCards = [
  {
    kicker: 'Work',
    count: 'AT&T',
    title: 'Experience',
    text: 'SDE-2 applied AI at AT&T, earlier SDE-1 systems work, and the roles that came before.',
    href: '/experience',
    cta: 'View experience',
  },
  {
    kicker: 'Open source',
    count: '5',
    title: 'Projects',
    text: 'Side projects around AI lineage, incident investigation, agents, and workflows.',
    href: '/projects',
    cta: 'View projects',
  },
  {
    kicker: 'Long-form',
    count: '11',
    title: 'Blogs',
    text: 'Essays on thinking, agent reliability, production AI, and the work of turning information into insight.',
    href: '/blogs',
    cta: 'View blogs',
  },
  {
    kicker: 'Speaking',
    count: '3',
    title: 'Talks',
    text: 'Meetup talks on frontend security and React 19, plus earlier research speaking.',
    href: '/talks',
    cta: 'View talks',
  },
  {
    kicker: 'Chapters',
    count: '2026—2022',
    title: 'Journey',
    text: 'A reverse timeline from this year’s applied AI work back to the 2022 build-in-the-open chapter.',
    href: '/journey',
    cta: 'View journey',
  },
  {
    kicker: 'Rooms',
    count: '4',
    title: 'Community',
    text: 'MOSAIC, React Kolkata, FOSS Bangalore, and public-interest AI work with People Plus AI.',
    href: '/community',
    cta: 'View community',
  },
  {
    kicker: 'Now',
    count: '6',
    title: 'Exploring',
    text: 'Agent reliability, software factories, inference engineering, evals, and data for AI systems.',
    href: '/exploring',
    cta: 'View exploring',
  },
  {
    kicker: 'Research',
    count: '2020',
    title: 'Paper',
    text: 'Swasthya Mitra, an Ethereum healthcare DApp, published in IJLEMR.',
    href: 'http://www.ijlemr.com/papers/volume5-issue12/8-IJLEMR-44437.pdf',
    cta: 'View paper',
    external: true,
  },
] as const

export const journey = [
  {
    step: '01',
    year: '2026',
    title: 'Draw insight from information.',
    tone: 'plum',
    summary:
      'The current year is applied AI with engineering discipline: reliability, evaluations, and refusing to outsource the thinking.',
    beats: [
      'AT&T SDE-2 — Document RAG, LangGraph workflows, DeepAgent orchestration, evaluations, and continual memory.',
      'Agent reliability, software factories, inference engineering, and contributions around vLLM.',
      'MOSAIC 2026 under The Technology Tribe, including the 9 May conference at Nimhans Auditorium.',
      'Led React Kolkata’s social media team from Dec ’25 – March ’26, and wrote The Art of Drawing Insights from Information.',
    ],
  },
  {
    step: '02',
    year: '2025',
    title: 'Step into applied AI.',
    tone: 'lilac',
    summary:
      'SDE-2 began in June. The year also asked for direction: production systems, speaking, and community work in the same stretch.',
    beats: [
      'AT&T SDE-1 through June, then SDE-2 from Jun 2025 — backend applied AI for production agentic LLM systems.',
      'React Play Bengaluru talk on React 19 in January.',
      'Hosted Fifth Elephant Conference 2025, and led React Kolkata’s social media team from December.',
      'A harder year of figuring out direction, including a gym attempt that did not stick until 2026.',
    ],
  },
  {
    step: '03',
    year: '2024',
    title: 'Speak, then think wider.',
    tone: 'mint',
    summary:
      'Enterprise delivery continued, and the year closed with a choice: breadth of thinking, attention to detail, and connecting broken pieces of information alongside code.',
    beats: [
      'AT&T SDE-1 — the Snowflake data product serving 1.4M+ customers a year in a $4B mobility promo.',
      'React Bangalore talks: Web Security Armor in November, React 19 in December.',
      'FOSS Bangalore social media team through August 2024.',
      'End of 2024: chose breadth of thinking and connecting information, not only shipping code.',
    ],
  },
  {
    step: '04',
    year: '2023',
    title: 'Own production systems.',
    tone: 'peach',
    summary:
      'The internship-to-full-time turn. Customer remediation at Wells Fargo, then AT&T systems that had to hold up in production.',
    beats: [
      'Wells Fargo intern analyst, May–Jul — customer remediation with operations, compliance, and risk.',
      'Joined AT&T as SDE-1 in July, on-site in Bengaluru.',
      'Started owning the promo data product, rule engine, Snowflake migration, and stakeholder dashboards.',
      'Joined the FOSS Bangalore social media team in September.',
    ],
  },
  {
    step: '05',
    year: '2022',
    title: 'Build in the open.',
    tone: 'sand',
    summary:
      'Web3, payments, and frontend work turned earlier research habits into shipped product instincts.',
    beats: [
      'GoGame — secure cryptocurrency payment flows with the product team.',
      'Blockchain Council — Solidity contracts and an education metaverse prototype.',
      'Hackathons and DApps that made systems thinking feel practical.',
    ],
  },
] as const

export const yearReview = {
  kicker: '2026',
  title: 'The art of drawing insights from information',
  lede: 'When everybody has access to the same information, the differentiator is who can see more in what they know. 2026 was a year of depth, breadth, and refusing to outsource the thinking.',
  href: 'https://sujalmaiti123456.substack.com/p/the-art-of-drawing-insights-from',
  chapters: [
    {
      when: 'Jan — Mar',
      title: 'Learning by being the weakest person in the room',
      text: 'Production agentic AI had no comfortable playbook. The work was system design, failure modes, and shipping what a demo cannot prove. Outside AT&T: helping a startup deploy adtech agentic AI, and leading React Kolkata’s social media team through March.',
    },
    {
      when: 'Apr — Jun',
      title: 'Learning how other people think',
      text: 'Management consulting books, daily HBR, and conversations with people far ahead in experience. Professionally: agent reliability, before it became an industry slogan. Personally: organising MOSAIC under The Technology Tribe — 8–9 meetups and one full conference.',
    },
    {
      when: 'Jul — Sep',
      title: 'The burnout chapter',
      text: 'Body and mind asked for a pause. The work continued anyway: side projects on agentic reliability, evaluations, and software factories; inference engineering and contributions to vLLM; DSA and system design through Arpit Bhayani’s material.',
    },
    {
      when: 'Oct — Dec',
      title: 'Back to going all guns blazing',
      text: 'Groundwork on self-evolving systems, agent evaluations, and software factories. A month of data engineering through the lens of AI. Then a real product with a friend — about halfway through — and the lesson that knowing how something should work is different from making it work.',
    },
  ],
  complimentary:
    'Mangalore and Udupi in September, Mumbai in early October, Kolkata after. Guitar, still in progress. Gym consistency after a failed 2025 attempt, and about 5 kg gained. Travel teaches observation. An instrument teaches patience. The gym teaches consistency.',
  people: {
    personal: 'Sarika Atri, Utkarsh (UT), Shilpi, Anshul, Sowmya, Chitra, Saikat, Anuj',
    professional: 'Aditya, Anuraj, Akshay, Arun, Jayant, Sanobar',
    friends: 'Shreyas, Tanya, Shashank',
  },
}

export type ExperienceRole = {
  title: string
  period: string
  workplace?: string
  bullets: string[]
  stack?: string[]
}

export type ExperienceItem = {
  company: string
  href?: string
  place?: string
  type?: string
  roles: ExperienceRole[]
  paper?: { label: string; href: string }
}

export const experience: ExperienceItem[] = [
  {
    company: 'AT&T',
    place: 'Bengaluru, Karnataka, India',
    type: 'Full-time · 3 yrs 6 mos',
    roles: [
      {
        title: 'SDE-2',
        period: 'Jun 2025 – Present · 1 yr 7 mos',
        workplace: 'Hybrid',
        bullets: [
          'Backend Applied AI Engineer building production-grade agentic LLM systems and orchestration infrastructure at enterprise scale.',
          'Built and maintained platform services powering centralized Document RAG infrastructure for a company-wide conversational AI platform.',
          'Designed and implemented LangGraph-based agentic workflows for structured reasoning, multi-step execution, and tool orchestration.',
          'Contributed to the DeepAgent Orchestrator, coordinating and optimizing execution across multiple LangGraph workflows for reliability and performance.',
          'Built agent evaluation frameworks and continual-memory systems that capture execution history and feedback, enabling self-improving agents.',
        ],
        stack: [
          'LangGraph',
          'LangChain',
          'FastAPI',
          'Pydantic',
          'MySQL',
          'ReactJS',
          'TypeScript',
          'Azure',
          'Docker',
          'Kubernetes',
        ],
      },
      {
        title: 'SDE-1',
        period: 'Jul 2023 – Jun 2025 · 2 yrs',
        workplace: 'On-site',
        bullets: [
          'Architected and owned a data product (Spring Boot, ReactJS, Snowflake) processing 1.4M+ customers/year as part of a $4B mobility promo initiative. Improved web application performance by optimizing code, reducing load times by 14 percentage points, and enhancing overall user experience.',
          'Introduced a rule engine for complex lead qualification logic, enhancing system maintainability and reducing manual review overhead.',
          'Migrated legacy promo data pipelines onto Snowflake, improving reporting reliability and query performance for downstream marketing analytics.',
          'Built stakeholder-facing dashboards summarizing campaign performance, adoption, and lead-quality metrics.',
          'Wrote automated regression tests covering promo eligibility rules, reducing production defects across release cycles.',
          'Collaborated with marketing teams to align tech solutions with strategic campaign goals, boosting operational efficiency.',
        ],
        stack: [
          'Java',
          'Spring Boot',
          'ReactJS',
          'TypeScript',
          'Redux',
          'Snowflake',
          'PostgreSQL',
          'Azure',
        ],
      },
    ],
  },
  {
    company: 'Skynetic Ventures',
    href: 'https://skyneticventures.com/',
    type: 'Consulting',
    roles: [
      {
        title: 'Tech Consultant',
        period: 'Present',
        bullets: [
          'Help Skynetic Ventures as a tech consultant, particularly on agentic AI and web app development.',
        ],
      },
    ],
  },
  {
    company: 'Unsaid Talks',
    href: 'https://unsaidtalks.com/',
    type: 'Mentorship',
    roles: [
      {
        title: 'Mentor',
        period: 'Present',
        bullets: ['Mentor students at Unsaid Talks.'],
      },
    ],
  },
  {
    company: 'Wells Fargo',
    type: 'Internship',
    roles: [
      {
        title: 'Intern Analyst',
        period: 'May 2023 – Jul 2023',
        bullets: [
          'Worked on customer remediation initiatives focused on identifying, analyzing, and resolving customer impact arising from operational gaps and control failures.',
          'Reviewed customer data and transaction records to assess harm, validated remediation eligibility, and supported corrective actions such as refunds, fee reversals, or account adjustments.',
          'Collaborated with operations, compliance, and risk teams so remediation aligned with regulatory expectations and internal policies.',
        ],
      },
    ],
  },
  {
    company: 'Blockchain Council',
    place: 'Remote',
    type: 'Internship',
    roles: [
      {
        title: 'Blockchain Developer Intern',
        period: 'Jul 2022 – Aug 2022 · 2 mos',
        bullets: [
          'Built Smart Contracts in Solidity for solving education-related problems.',
          'Developed a metaverse solution for the educational domain.',
        ],
        stack: ['Solidity', 'JavaScript', 'HTML5', 'CSS3', 'Ethereum'],
      },
    ],
  },
  {
    company: 'GoGame',
    place: 'Bengaluru, India',
    type: 'Full-time',
    roles: [
      {
        title: 'Frontend Developer',
        period: 'Jun 2022 – Aug 2022 · 3 mos',
        bullets: [
          'Developed and implemented a secure payment system using cryptocurrency.',
          'Collaborated with the development team to integrate blockchain-based payment solutions.',
        ],
        stack: ['Blockchain', 'Cryptocurrency', 'Web3'],
      },
    ],
  },
  {
    company: 'Nokia',
    place: 'Remote',
    type: 'Internship',
    roles: [
      {
        title: 'Research Intern',
        period: 'May 2020 – Oct 2020 · 6 mos',
        bullets: [
          'Developed and deployed cross-platform mobile applications using Flutter for both iOS and Android.',
          'Integrated Firebase for backend services and implemented an AI-powered chatbot for user queries.',
          'Created a COVID-19 tracking application with real-time data visualization using pie charts.',
          'Implemented FAQs, myth busters, and donation options for the PM Relief Fund.',
          'Developed AI algorithms using CNN for predicting COVID-19 curve flattening timelines.',
        ],
        stack: ['Flutter', 'Firebase', 'AI/ML', 'CNN', 'Mobile Development'],
      },
    ],
  },
  {
    company: 'Symbiosis International University',
    place: 'Remote',
    type: 'Freelance / Research',
    paper: {
      label: 'View Research Paper',
      href: 'http://www.ijlemr.com/papers/volume5-issue12/8-IJLEMR-44437.pdf',
    },
    roles: [
      {
        title: 'Research Intern',
        period: 'Aug 2020 – Oct 2020 · 3 mos',
        bullets: [
          'Conducted research on the intersection of technology and healthcare, focusing on data management challenges during the COVID-19 pandemic.',
          'Developed “Swasthya Mitra,” an Ethereum-based Blockchain DApp for doctor appointments and medical supply chain management.',
          'Addressed the 40% increase in counterfeit medicines by implementing a transparent supply chain tracking system.',
          'Created a solution to improve patient data accessibility and reduce treatment delays during the pandemic.',
          'Published research in the International Journal of Latest Engineering and Management Research (IJLEMR).',
        ],
        stack: [
          'Ethereum',
          'Blockchain',
          'Smart Contracts',
          'DApp Development',
          'Supply Chain',
          'Machine Learning',
        ],
      },
    ],
  },
]

export const earlySpeaking = {
  title: 'How to Conduct Effective Research',
  role: 'Guest Speaker',
  when: '2020 · Online Event',
  about:
    'Shared insights and methodologies for conducting effective research in technology and healthcare, based on developing blockchain solutions for healthcare challenges during the COVID-19 pandemic.',
  href: 'https://www.youtube.com/watch?v=1HELlUhRT18&t=2945s',
  thumb: 'https://img.youtube.com/vi/1HELlUhRT18/maxresdefault.jpg',
}

export type Project = {
  name: string
  year: string
  blurb: string
  problem: string
  solution: string
  significance?: string
  working?: string
  stack: string[]
  links: { label: string; href: string }[]
  video?: string
  poster?: string
}

export const projects: Project[] = [
  {
    name: 'Parley',
    year: '2026',
    blurb:
      'A proxy-agent standup for a small engineering team. In progress, with a late January release.',
    problem:
      'Standup still depends on people writing what they did. The real record already lives in GitHub, Slack, Gmail, Linear, and coding sessions, so the meeting becomes a second, slower copy of work the tools already know.',
    solution:
      'Parley gives each person an agent that learns from the tools they already use, then speaks for them in a shared room. People do not write the standup. Their tools and coding sessions do. Events become claims: who is changing what, what depends on what, what is done versus still in progress, and who asked whom for time.',
    significance:
      'Your tools, in one room. At standup the agents post updates. When two updates disagree, the agents involved discuss it. What they can settle is written back into the tools. What they cannot settle is left for a person, with the question, the options, and who decides.',
    working:
      'Parley reads GitHub, Slack, Gmail, Linear, and coding sessions from Cursor, Claude Code, and Codex. Drift and dependency are settled by the Judge. Collision, overlap, and priority stay with a person. The screens are Office, Brief, Conflicts, Agents, Graph, and Sources. Writes such as a Linear ticket, a Slack post, or a GitHub comment go through one queue, so a failed call can retry. Gmail is sent only after a person releases it.',
    stack: ['GitHub', 'Slack', 'Gmail', 'Linear', 'Cursor', 'Claude Code', 'Codex'],
    links: [],
    video: asset('/work/parley.mp4'),
    poster: asset('/work/parley.jpg'),
  },
  {
    name: 'Meeting Planner',
    year: '2026',
    blurb:
      'An AI meetup concierge that turns “Let’s meet for dinner” into a booked table, shared directions, and payment.',
    problem:
      'Planning a meetup still means hopping across apps to pick a restaurant, find a fair location, check the weather, book a table, share directions, and settle payment. Each of those small decisions adds friction, and that friction is often enough for people to postpone or drop the plan.',
    solution:
      'Meeting Planner takes the intent in natural language, gathers participants, cuisine, budget, and timing, then picks a place that keeps travel fair. It factors in weather, finds restaurants through Swiggy, lets people browse alternatives in conversation, books the table on confirmation, generates navigation for each attendee, and starts checkout through Prava.',
    significance:
      'Swiggy already has restaurant inventory, dining partnerships, and payments. What is still manual is the decision-making before every booking. Capturing intent at the start can raise Dineout conversions and make Swiggy the place people begin the plan, not only the place they search after deciding.',
    working:
      'The concierge asks for locations, cuisine, and budget, then proposes options with travel times, weather, and a restaurant. People can confirm a booking, open a route for each attendee, and complete a Prava checkout. The same orchestration can extend from dinners to birthdays, office lunches, movie nights, and other social plans.',
    stack: ['Swiggy MCP', 'Prava Pay', 'Weather', 'Maps'],
    links: [],
    video: asset('/work/meeting-planner.mp4'),
    poster: asset('/work/meeting-planner.jpg'),
  },
  {
    name: 'Lineage',
    year: '2026',
    blurb:
      'An AI-SBOM platform that records how AI-generated code moved from prompt to production.',
    problem:
      'Teams now ship code from Copilot, Cursor, and Claude Code without a durable record of which model wrote it, which spec governed it, who reviewed it, or whether untouched AI code reached production.',
    solution:
      'Lineage stores a provenance chain for every generation event: tool, model, prompt hash, files and lines changed, risk score, human review, spec snapshot, and deploy state. From that record you can inspect a repository, walk the event timeline, blame each line, trace generations back to governing specs, query the lineage in plain language, and generate audit reports.',
    significance:
      'Once AI writes a large share of the codebase, audits and incident reviews need the same trail that git blame already gives for people. Lineage makes AI authorship, review, and spec drift inspectable instead of anecdotal.',
    working:
      'Each generation becomes a lineage record. The overview rolls those records into AI coverage, untouched AI code, spec traceability, and high-risk AI in production with no human reviewer. AI Git Blame attributes every line as AI, human, or hybrid. Spec Traceability groups events by governing document and version, including drift. Query sends a question to Claude, which turns it into a structured lineage query. Compliance uses the same records to draft reports for SOC 2, ISO 42001, the EU AI Act, the RBI IT Framework, and FDA 21 CFR Part 11.',
    stack: ['Claude', 'React', 'AI-SBOM'],
    links: [{ label: 'Live', href: 'https://audit-trail-34.emergent.host/' }],
  },
  {
    name: 'Outage Sim',
    year: '2026',
    blurb:
      'A fog-of-war on-call simulator built from real postmortems and graded on investigative process.',
    problem:
      'Incident response is usually learned during a live outage. Postmortems explain what happened after the fact, but they do not train the order of checks, the red herrings, or the diagnosis under incomplete information.',
    solution:
      'Outage Sim drops you into reconstructed incidents — AWS S3 in 2017, Cloudflare in 2019, GitHub in 2018, plus SRE and GenAI failures. You see the first minutes of symptoms, choose which systems to query, then submit a diagnosis and a fix. Claude Sonnet 4.5 grades checkpoint coverage, investigative efficiency, diagnosis, and fix quality.',
    significance:
      'The useful skill is the investigation path, not memorizing the published root cause. The simulator scores process, and a GenAI failure school turns production AI incidents into a week-by-week curriculum.',
    working:
      'A scenario starts with symptoms, alerts, and one dashboard. Querying a system reveals only that system’s evidence, including red herrings. After you diagnose and propose a fix, the judge streams a score and reveals missed checkpoints, chased herrings, and the expert path. Pasting a new postmortem runs a LangGraph pipeline that turns it into a playable scenario. Scenarios also link through pattern tags and a graph of related failures.',
    stack: ['LangGraph', 'Claude', 'React'],
    links: [{ label: 'Live', href: 'https://chaos-investigator.emergent.host/' }],
  },
  {
    name: 'Prod Support Agent',
    year: '2025',
    blurb:
      'AI-powered incident detection and response platform that acts like a senior engineer on call.',
    problem:
      'Modern engineering teams are overwhelmed by alerts, not incidents. When something breaks, systems generate thousands of signals, forcing on-call engineers to manually figure out what is real, how severe it is, and what action to take—often under extreme time pressure.',
    solution:
      'An agentic incident detection and response platform that continuously listens to operational and security signals, filters out noise, detects real incidents, explains why they matter, and recommends the safest response. When confidence is high and risk is low, it fixes issues automatically in a controlled environment; otherwise, it escalates to humans with clear context and reasoning.',
    stack: ['LangChain', 'LangGraph', 'FastAPI', 'InMemory DB'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/sujal111/prod-support-agent',
      },
    ],
  },
  {
    name: 'n8n Workflow Automation',
    year: '2025',
    blurb:
      'A visual workflow automation platform that makes it easy to connect different services and automate processes.',
    problem:
      'Most automation tools are either too rigid for developers or too complex for non-technical users. Teams end up writing glue code for simple workflows or relying on fragile scripts that are hard to maintain.',
    solution:
      'A platform that lets users visually design workflows by connecting nodes, where each node represents an action like an API call, data transformation, or conditional logic. The system provides clear inputs, outputs, logs, and error handling, making debugging straightforward and workflows more reliable.',
    stack: ['LangChain', 'LangGraph', 'FastAPI', 'InMemory DB', 'ReactJS', 'React Flow'],
    links: [
      { label: 'Live', href: 'https://n8n-clone-web.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/sujal111/n8n-clone' },
    ],
  },
  {
    name: 'Exness Trading Platform',
    year: '2025',
    blurb:
      'A modern, simplified trading platform focusing on instant onboarding and transparent pricing.',
    problem:
      'Retail traders struggle with complex, opaque, and fragmented trading platforms that have steep learning curves, unclear fee structures, and limited real-time insights.',
    solution:
      'A trading platform featuring instant onboarding, fast execution, real-time market data, transparent pricing, and a clean UI that works for both beginners and advanced traders. The platform is built with a scalable backend architecture to support high-frequency trades and growth.',
    stack: ['WebSockets', 'FastAPI', 'PostgreSQL'],
    links: [{ label: 'GitHub', href: 'https://github.com/sujal111/exness-website' }],
  },
  {
    name: 'Nexus AI',
    year: '2025',
    blurb: 'AI-powered mortgage comparison and analysis platform.',
    problem:
      'Homebuyers struggle to compare mortgage rates across multiple lenders, facing a time-consuming process with multiple applications, credit checks, and a lack of transparency in loan terms.',
    solution:
      'An AI-powered platform that simplifies mortgage comparison through a one-form application process, provides a savings calculator, and ensures data security with bank-level encryption. The responsive design makes it accessible on all devices.',
    stack: ['LangChain', 'LangGraph', 'FastAPI', 'NextJS', 'Tailwind CSS'],
    links: [
      {
        label: 'Watch Demo',
        href: 'https://nexus-qpoxsn4t0-sujal111s-projects.vercel.app/',
      },
      { label: 'GitHub', href: 'https://github.com/sujal111/nexus-ai' },
    ],
  },
  {
    name: 'Multi-Agent Orchestration Platform',
    year: '2025',
    blurb:
      'A platform for managing complex, multi-step workflows across various systems and platforms.',
    problem:
      'Enterprises face significant challenges in managing complex workflows that span across various disconnected systems, leading to inefficiencies, manual handoffs, and difficulty in adapting to changing business needs.',
    solution:
      'A multi-agent orchestration platform that coordinates AI agents, provides a unified interface for cross-platform workflows, enables seamless integration between modern and legacy systems, and automates end-to-end business processes.',
    stack: ['LangChain', 'LangGraph', 'FastAPI', 'NextJS', 'Tailwind CSS'],
    links: [
      {
        label: 'Watch Demo',
        href: 'https://www.veed.io/view/2f1f15f1-63a4-4e47-a6b3-39848d5fc455',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/sujal111/multiagent-orchestrator',
      },
    ],
  },
]

export const openSource = {
  name: 'vLLM Semantic Router',
  repo: 'vllm-project/semantic-router',
  href: 'https://github.com/vllm-project/semantic-router',
  pullsHref: 'https://github.com/vllm-project/semantic-router/pulls?q=is%3Apr+author%3Asujal111',
  summary:
    'Contributor on the vLLM Semantic Router: model catalog, routing proposals, evaluation contracts, and runtime work.',
}

export type OpenSourcePull = {
  number: number
  title: string
  status: 'Merged' | 'Open' | 'Closed'
  when: string
  area: string
  href: string
}

export const openSourcePulls: OpenSourcePull[] = [
  {
    number: 7266,
    title: '[Feature] Add Qwen4-Max to the Model Catalog',
    status: 'Merged',
    when: 'Dec 13, 2026',
    area: 'evaluation-quality',
    href: 'https://github.com/vllm-project/semantic-router/pull/7266',
  },
  {
    number: 3086,
    title: '[Proposal] MoM first-class evaluation contract (#3038)',
    status: 'Merged',
    when: 'Nov 22, 2026',
    area: 'evaluation-quality',
    href: 'https://github.com/vllm-project/semantic-router/pull/3086',
  },
  {
    number: 5942,
    title: '[Feature] Model runtime: write open-label definitions on vela3-mini and vela3-flash',
    status: 'Merged',
    when: 'Nov 16, 2026',
    area: 'router-models-inference-runtime',
    href: 'https://github.com/vllm-project/semantic-router/pull/5942',
  },
  {
    number: 3494,
    title: '[Proposal] Calibrated success-constrained model selection (#3412)',
    status: 'Merged',
    when: 'Oct 16, 2026',
    area: 'mom-routing',
    href: 'https://github.com/vllm-project/semantic-router/pull/3494',
  },
  {
    number: 3098,
    title: '[Docs] Add agent-based routing proposal for Epic #2994',
    status: 'Merged',
    when: 'Sep 3, 2026',
    area: 'agentic-context',
    href: 'https://github.com/vllm-project/semantic-router/pull/3098',
  },
  {
    number: 5579,
    title: '[Feature] Record verified harness versions and the granularity their captures support',
    status: 'Open',
    when: 'Oct 28, 2026',
    area: 'evaluation-quality',
    href: 'https://github.com/vllm-project/semantic-router/pull/5579',
  },
  {
    number: 3721,
    title: '[Feature] Add shared per-ModelRef completion-token limits at provider dispatch',
    status: 'Open',
    when: 'Sep 11, 2026',
    area: 'mom-routing',
    href: 'https://github.com/vllm-project/semantic-router/pull/3721',
  },
  {
    number: 3523,
    title: '[Feature] Add a canonical side-effect-free config diff and dry-run Router API',
    status: 'Open',
    when: 'Sep 6, 2026',
    area: 'enterprise-environment',
    href: 'https://github.com/vllm-project/semantic-router/pull/3523',
  },
  {
    number: 3518,
    title: '[Feature] Add typed success estimates and immutable evidence snapshots',
    status: 'Open',
    when: 'Sep 5, 2026',
    area: 'mom-routing',
    href: 'https://github.com/vllm-project/semantic-router/pull/3518',
  },
  {
    number: 3083,
    title: '[Paused] MoM evaluation implementation — pending proposal #3086 (#3038)',
    status: 'Closed',
    when: 'Nov 7, 2026',
    area: 'evaluation-quality',
    href: 'https://github.com/vllm-project/semantic-router/pull/3083',
  },
  {
    number: 2990,
    title: '[Feature] Add a contributor journey skill for deployment and recipe workflows',
    status: 'Closed',
    when: 'Sep 16, 2026',
    area: 'developer-experience-ecosystem',
    href: 'https://github.com/vllm-project/semantic-router/pull/2990',
  },
]

export const talks = [
  {
    emoji: '🛡️',
    title: 'Web Security Armor',
    subtitle: 'Fortifying Frontend Apps Against Modern Threats',
    platform: 'React Bangalore',
    role: 'Speaker',
    when: 'Nov 2024',
    about:
      'A deep dive into real-world frontend security—covering XSS, CSRF, CSP, iFrame protection, security headers, and practical mitigation strategies used in production systems.',
    takeaway:
      'How to design secure-by-default frontend architectures without sacrificing developer velocity.',
    href: 'https://www.meetup.com/reactjs-bangalore/events/304056518/',
  },
  {
    emoji: '⚛️',
    title: 'Everything You Need to Know About React 19',
    subtitle: 'Upgrade paths for large-scale apps',
    platform: 'React Bangalore',
    role: 'Speaker',
    when: 'Dec 2024',
    about:
      'An end-to-end walkthrough of React 19—new features, concurrent rendering updates, compiler insights, and what actually matters when upgrading large-scale applications.',
    takeaway:
      'Clear upgrade paths, mental models, and production-ready adoption strategies for React 19.',
    href: 'https://www.meetup.com/reactjs-bangalore/events/304339695/',
  },
  {
    emoji: '⚛️',
    title: 'Everything You Want to Know About React 19',
    subtitle: 'Everyday frontend engineering',
    platform: 'React Play Bengaluru',
    role: 'Speaker',
    when: 'Jan 2025',
    about:
      'A practical, no-fluff session focused on how React 19 changes everyday frontend engineering—performance, DX, and long-term maintainability.',
    takeaway:
      'When to adopt React 19, what to avoid, and how to future-proof React codebases.',
    href: 'https://www.meetup.com/reactplay-bengaluru/events/305195721/',
  },
]

export const tribe = {
  name: 'The Technology Tribe',
  href: 'https://thetechnologytribe.com/index.html',
  conferenceHref: 'https://thetechnologytribe.com/conference.html',
  role: 'Organising and anchoring meetups · Leading social media, including MOSAIC',
  body: 'A practitioner-led community for thoughtful exchange, collective learning, and purposeful collaboration. I help organise and anchor the meetups, and I lead social media, including MOSAIC, the annual conference.',
  mosaic:
    'MOSAIC 2026, Substance Over Sound Bites, ran on 9 May 2026 at Nimhans Auditorium. Organising the year meant 8–9 meetups and one full-fledged conference.',
  photos: [
    {
      src: asset('/tribe/mosaic-2026.jpg'),
      alt: 'MOSAIC 2026 team on stage, presented by The Technology Tribe',
      caption: 'MOSAIC 2026 · Presented by The Technology Tribe',
      wide: true,
    },
    {
      src: asset('/tribe/october-mix.jpg'),
      alt: 'The October Mix meetup poster with conversations on content engineering, reliability, memory, and enterprise data',
      caption: 'The October Mix · Conversations and community · 10 October',
    },
    {
      src: asset('/tribe/behind-the-scene.jpg'),
      alt: 'Behind the scene poster from Technology Tribe work-in-progress sessions',
      caption: 'Behind the scene · Work in progress',
    },
  ],
}

export const community = [
  {
    name: 'The Technology Tribe · MOSAIC',
    href: 'https://thetechnologytribe.com/index.html',
    body: 'A closed-door, practitioner-led community. Organising MOSAIC meant 8–9 meetups over the year and one full-fledged conference — rooms with people who see the world differently.',
    role: 'Organising and anchoring meetups · Leading social media, including MOSAIC',
    items: [
      {
        title: 'Mosaic 2026',
        href: 'https://thetechnologytribe.com/conference.html',
        text: 'Sat, 9 May 2026 · Nimhans Auditorium, Bangalore. Substance over sound bites, with recordings now live.',
      },
    ],
  },
  {
    name: 'People Plus AI',
    href: 'https://peopleplus.ai/',
    body: 'Backend APIs for public-interest AI products.',
    items: [
      {
        title: 'STHAAN',
        href: 'https://github.com/PeoplePlusAI/StHAAN',
        text: 'Sthaan tackled the unstructured address problem in Tier-2+ India, where users describe locations like “behind the temple.” I was involved in the backend development team for APIs related to Sthaan.',
      },
      {
        title: 'ConsumeWise AI',
        href: 'https://github.com/PeoplePlusAI/ConsumeWiseAi',
        text: 'A DPI platform for verifiable product health and environmental impact, an open repository of product data, and personalized recommendations for healthier, more sustainable consumption. I built backend APIs for this platform.',
      },
    ],
  },
  {
    name: 'React Kolkata',
    href: 'https://reactkolkata.com/',
    body: 'A community-driven group for knowledge-sharing, collaboration, and career growth for React developers across Kolkata and beyond.',
    role: 'Leading the social media team from Dec ’25 – March ’26.',
  },
  {
    name: 'FOSS Bangalore',
    href: 'https://fossunited.org/c/bengaluru',
    body: 'FOSS United Bengaluru is the first city chapter of the FOSS United community.',
    role: 'Social media team · Sept ’23 – Aug ’24',
    photo: {
      src: asset('/foss/group.jpg'),
      alt: 'FOSS Bangalore community group photo from FOSS days',
      caption: 'FOSS Bangalore · Social media team · Sept ’23 – Aug ’24',
    },
  },
]

export const featuredEssay = {
  title: 'The Art of Drawing Insights from Information',
  date: 'Dec 9, 2026',
  publication: "coder’s Newsletter",
  excerpt:
    'In a world where everyone has access to information, the ability to think might just become our greatest differentiator. Depth and breadth. Don’t surrender your thinking.',
  href: 'https://sujalmaiti123456.substack.com/p/the-art-of-drawing-insights-from',
}

export type Article = {
  title: string
  href: string
  date: string
  year: string
}

export const techBlogs: Article[] = [
  {
    title: "I Think We're About to Have a Distributed Systems Problem Disguised as an AI Problem",
    href: 'https://sujal.hashnode.dev/i-think-we-re-about-to-have-a-distributed-systems-problem-disguised-as-an-ai-problem',
    date: 'Nov 11, 2026',
    year: '2026',
  },
  {
    title: 'Your AI Agent Said It Completed the Task. Did It Actually?',
    href: 'https://sujal.hashnode.dev/your-ai-agent-said-it-completed-the-task-did-it-actually',
    date: 'Nov 8, 2026',
    year: '2026',
  },
  {
    title: 'Your AI Agent Has Logs. So Why Is It Still So Difficult to Debug?',
    href: 'https://sujal.hashnode.dev/your-ai-agent-has-logs-so-why-is-it-still-so-difficult-to-debug',
    date: 'Nov 8, 2026',
    year: '2026',
  },
  {
    title: 'The Hardest Part of Agentic AI Isn’t Building the Agent. It’s Teaching It to Improve.',
    href: 'https://sujal.hashnode.dev/the-hardest-part-of-agentic-ai-isn-t-building-the-agent-it-s-teaching-it-to-improve',
    date: 'Aug 29, 2026',
    year: '2026',
  },
  {
    title: 'Your AI Agent Works. Now Make It Production-Ready',
    href: 'https://sujal.hashnode.dev/your-ai-agent-works-now-make-it-production-ready',
    date: 'Aug 23, 2026',
    year: '2026',
  },
  {
    title: 'Art of Building Resilient and Scalable Systems: Adaptive Learning System :)',
    href: 'https://sujal.hashnode.dev/adaptive-learning-system',
    date: 'Feb 23, 2026',
    year: '2026',
  },
  {
    title: 'Why Agent Harnesses Become Critical in 2026',
    href: 'https://sujal.hashnode.dev/why-agent-harnesses-become-critical-in-2026',
    date: 'Jan 31, 2026',
    year: '2026',
  },
  {
    title: 'Agentic Browsers Unleashed: Revolutionizing AI SEO in 2025 and Beyond',
    href: 'https://sujal.hashnode.dev/agentic-browsers-unleashed-revolutionizing-ai-seo-in-2025-and-beyond',
    date: 'Dec 20, 2025',
    year: '2025',
  },
  {
    title: 'Hiring in the AI Era: How to Tell If You’re Talking to a Candidate — or Their Tools',
    href: 'https://sujal.hashnode.dev/hiring-in-the-ai-era-how-to-tell-if-youre-talking-to-a-candidate-or-their-tools',
    date: 'Nov 29, 2025',
    year: '2025',
  },
  {
    title: 'The Future of Agentic AI Memory: Advanced Concepts and Emerging Patterns',
    href: 'https://sujal.hashnode.dev/the-future-of-agentic-ai-memory-advanced-concepts-and-emerging-patterns',
    date: 'Nov 28, 2025',
    year: '2025',
  },
  {
    title: 'Architectural Patterns for Agentic AI Memory: From Theory to Practice',
    href: 'https://sujal.hashnode.dev/architectural-patterns-for-agentic-ai-memory-from-theory-to-practice',
    date: 'Nov 28, 2025',
    year: '2025',
  },
  {
    title: "The Memory Challenge in Agentic AI: Why Context Isn't Enough",
    href: 'https://sujal.hashnode.dev/the-memory-challenge-in-agentic-ai-why-context-isnt-enough',
    date: 'Nov 28, 2025',
    year: '2025',
  },
  {
    title: 'Handling APIs in React applications',
    href: 'https://sujal.hashnode.dev/handling-apis-in-react-applications',
    date: 'Aug 20, 2024',
    year: '2024',
  },
  {
    title: 'Web Accessibility with ARIA and HTML',
    href: 'https://sujal.hashnode.dev/web-accessibility-with-aria-and-html',
    date: 'Jul 14, 2024',
    year: '2024',
  },
  {
    title: 'Gzip Compression in Spring Boot',
    href: 'https://sujal.hashnode.dev/gzip-compression-in-spring-boot',
    date: 'Jun 25, 2024',
    year: '2024',
  },
  {
    title: 'DB Migration: Flyway using SpringBoot',
    href: 'https://sujal.hashnode.dev/db-migration-flyway-using-springboot',
    date: 'Jun 19, 2024',
    year: '2024',
  },
  {
    title: 'Idempotent APIs',
    href: 'https://sujal.hashnode.dev/idempotent-apis',
    date: 'Jun 15, 2024',
    year: '2024',
  },
  {
    title: 'Pagination in SpringBoot',
    href: 'https://sujal.hashnode.dev/pagination-in-springboot',
    date: 'Jun 9, 2024',
    year: '2024',
  },
  {
    title: "Unraveling India's Growth Odyssey: The Digital Public Infrastructure Revolution(DPIs)",
    href: 'https://sujal.hashnode.dev/unraveling-indias-growth-odyssey-the-digital-public-infrastructure-revolutiondpis',
    date: 'Jan 21, 2024',
    year: '2024',
  },
  {
    title: 'Profiling ReactJS Applications for Optimal Performance using Profiler API',
    href: 'https://sujal.hashnode.dev/profiling-reactjs-applications-for-optimal-performance-using-profiler-api',
    date: 'Jul 22, 2023',
    year: '2023',
  },
  {
    title: 'React Server Components: A Revolutionary Approach to Server-Side Rendering',
    href: 'https://sujal.hashnode.dev/react-server-components-a-revolutionary-approach-to-server-side-rendering',
    date: 'Jul 21, 2023',
    year: '2023',
  },
  {
    title: 'Journey at AT&T',
    href: 'https://sujal.hashnode.dev/journey-at-att',
    date: 'Jul 13, 2023',
    year: '2023',
  },
  {
    title: 'Unit Testing in ReactJS',
    href: 'https://sujal.hashnode.dev/unit-testing-in-reactjs',
    date: 'Mar 14, 2023',
    year: '2023',
  },
  {
    title: 'Commands of Git & Github',
    href: 'https://sujal.hashnode.dev/commands-of-git-github',
    date: 'Mar 14, 2023',
    year: '2023',
  },
  {
    title: 'Css Selectors',
    href: 'https://sujal.hashnode.dev/css-selectors',
    date: 'Mar 14, 2023',
    year: '2023',
  },
  {
    title: 'Art of Managing & Working around Data: DataLake',
    href: 'https://sujal.hashnode.dev/art-of-managing-working-around-data-datalake',
    date: 'Feb 7, 2023',
    year: '2023',
  },
  {
    title: 'Journey of HTTP',
    href: 'https://sujal.hashnode.dev/journey-of-http',
    date: 'Feb 3, 2023',
    year: '2023',
  },
  {
    title: 'Basic Linux Commands',
    href: 'https://sujal.hashnode.dev/basic-linux-commands',
    date: 'Jan 27, 2023',
    year: '2023',
  },
  {
    title: 'Blockchain in Healthcare',
    href: 'https://sujal.hashnode.dev/blockchain-in-healthcare',
    date: 'Oct 26, 2022',
    year: '2022',
  },
  {
    title: 'Protocol As A Service',
    href: 'https://sujal.hashnode.dev/protocol-as-a-service',
    date: 'Oct 1, 2022',
    year: '2022',
  },
  {
    title: 'Advantages Of Contributing To Foss(free Open Source Software)',
    href: 'https://sujal.hashnode.dev/advantages-of-contributing-to-fossfree-open-source-software',
    date: 'Sep 30, 2022',
    year: '2022',
  },
  {
    title: 'Web3 Identity',
    href: 'https://sujal.hashnode.dev/web3-identity',
    date: 'Sep 30, 2022',
    year: '2022',
  },
  {
    title: 'What is Execution Context and Callstack',
    href: 'https://sujal.hashnode.dev/what-is-execution-context-and-callstack',
    date: 'Sep 30, 2022',
    year: '2022',
  },
  {
    title: 'Hoisting and Call Stack',
    href: 'https://sujal.hashnode.dev/hoisting-and-call-stack',
    date: 'Sep 30, 2022',
    year: '2022',
  },
]

export const thoughtBlogs: Article[] = [
  {
    title: 'The Art of Drawing Insights from Information',
    href: 'https://sujalmaiti123456.substack.com/p/the-art-of-drawing-insights-from',
    date: 'Dec 9, 2026',
    year: '2026',
  },
  {
    title: 'The Grandstands Are Full, But Not Everyone Gets to Play - Wimbeldon Economy',
    href: 'https://sujalmaiti123456.substack.com/p/the-grandstands-are-full-but-not',
    date: 'Dec 5, 2026',
    year: '2026',
  },
  {
    title: 'WE LIVE FOR THAT 1% :)))',
    href: 'https://sujalmaiti123456.substack.com/p/we-live-for-that-1',
    date: 'Dec 4, 2026',
    year: '2026',
  },
  {
    title: 'Your AI Agent Has Logs. So Why Is It Still So Difficult to Debug?',
    href: 'https://sujalmaiti123456.substack.com/p/your-ai-agent-has-logs-so-why-is',
    date: 'Nov 8, 2026',
    year: '2026',
  },
  {
    title: 'The Real Superpower in the AI Era Isn’t Knowing the Answer. It’s Asking Better Questions',
    href: 'https://sujalmaiti123456.substack.com/p/the-real-superpower-in-the-ai-era',
    date: 'Sep 14, 2026',
    year: '2026',
  },
  {
    title: 'Strong Opinions, Loosely Held',
    href: 'https://sujalmaiti123456.substack.com/p/strong-opinions-loosely-held',
    date: 'Sep 4, 2026',
    year: '2026',
  },
  {
    title: 'ART OF INFLUENCING WITHOUT AUTHORITY',
    href: 'https://sujalmaiti123456.substack.com/p/influence-without-authority-how-to',
    date: 'Sep 3, 2026',
    year: '2026',
  },
  {
    title:
      'The AI-Native Imperative: How Artificial Intelligence Is Fundamentally Rewiring the Way Business Operates',
    href: 'https://sujalmaiti123456.substack.com/p/the-ai-native-imperative-how-artificial',
    date: 'Feb 22, 2026',
    year: '2026',
  },
  {
    title: 'Hiring in the AI Era: How to Tell If You’re Talking to a Candidate — or Their Tools',
    href: 'https://sujalmaiti123456.substack.com/p/hiring-in-the-ai-era-how-to-tell',
    date: 'Nov 29, 2025',
    year: '2025',
  },
  {
    title: 'Real-Time Updates in Web Applications: API Polling, Server-Sent Events, and WebSockets',
    href: 'https://sujalmaiti123456.substack.com/p/real-time-updates-in-web-applications',
    date: 'Oct 19, 2024',
    year: '2024',
  },
]

export const articles = [...techBlogs, ...thoughtBlogs]

export const exploring = [
  {
    emoji: '🧠',
    title: 'Agent reliability, evals, and continual memory',
    text: 'Building evaluation frameworks and continual-memory systems that capture execution history and feedback, so agents can improve instead of merely completing a demo.',
  },
  {
    emoji: '🏭',
    title: 'Software factories and self-evolving systems',
    text: 'Laying groundwork around self-evolving systems, agent evaluations, and the infrastructure required to make autonomous systems dependable.',
  },
  {
    emoji: '⚡',
    title: 'Inference engineering and vLLM',
    text: 'Learning how models are served, how inference works, and what happens underneath the abstractions most application developers take for granted. Contributing to vLLM.',
  },
  {
    emoji: '🛡️',
    title: 'Security & Evals in GenAI',
    text: 'Investigating security challenges in generative AI and developing robust evaluation frameworks to ensure safe and reliable AI systems.',
  },
  {
    emoji: '🎮',
    title: 'Multi-Player AI Collaboration Hubs',
    text: 'Building shared workspaces where multiple humans and AI agents can co-edit code and documentation, extending single-player tools like Cursor. Leveraging Mem0/A-mem for agent memory syncing across teams with real-time WebSocket alignment.',
    stack: 'ReactJS, FastAPI, WebSockets, LLM evaluation tools',
  },
  {
    emoji: '📦',
    title: 'Data engineering through the lens of AI',
    text: 'A month spent learning data engineering for AI systems, then jumping into the software factory rabbit hole. Document RAG platform work sits next to this.',
  },
]

export const hosting = {
  title: 'Fifth Elephant Conference (by Hasgeek) – 2025',
  role: 'Emcee / Anchor',
  editions: ['❄️ Winter Edition', '☀️ Summer Edition'],
  focus:
    'Hosting developer-focused sessions, engaging speakers, and guiding audiences through deep-tech narratives across AI, data, and engineering leadership.',
  photo: {
    src: asset('/hosting/fifth-elephant.jpg'),
    alt: 'At the Fifth Elephant Conference podium, with the Less Hype, More Engineering banner',
    caption: 'Fifth Elephant Conference · 2025',
  },
}

export const beyondTech = {
  title: 'Beyond Tech',
  text: 'Travel, guitar, and the gym sit next to the engineering. Mangalore and Udupi in September, Mumbai in early October, Kolkata after. Guitar is still a work in progress. The gym finally stuck in 2026, after a failed 2025 attempt, with about 5 kg gained.',
  notes: [
    'Travelling makes you observe.',
    'Learning an instrument teaches patience, patterns, and attention to detail.',
    'The gym teaches consistency, even when the immediate results are quiet.',
  ],
}
