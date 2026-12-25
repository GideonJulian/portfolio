export const projects = [
  {
    slug: "phollo",
    number: "01",
    name: "Phollo",
    category: "Copy Trading",
    description:
      "A copy-trading interface that helps MT5 traders follow leaders and view trading activity.",
    problem:
      "Manually copying signals from WhatsApp and Telegram can be slow, inconvenient, and prone to mistakes. Phollo offers a way to follow trading leaders and copy trades through MT5.",
    role: "Frontend Engineer",
    contribution:
      "Built user-facing interfaces and a responsive product experience.",
    technologies: [
      "React.js",
      "Flowchart",
      "Claude AI (UI design assistance)",
    ],
    challenge:
      "Making complex copy-trading activities and account information easy to understand and navigate.",
    solution:
      "Built clear interfaces for discovering leaders, managing copiers, and viewing trading information across devices.",
    image: "/project-assets/phollo-home.png",
    imageAlt: "Phollo copy-trading product landing page",
    layout: "overlap",
    live: "https://phollo.vercel.app/",
    gallery: [
      {
        src: "/project-assets/phollo-home.png",
        alt: "Phollo landing page describing its MT5 copy-trading service",
        caption: "Product landing page",
      },
      {
        src: "/project-assets/phollo-dashboard.png",
        alt: "Phollo mobile dashboard for a trading leader",
        caption: "Leader dashboard",
      },
    ],
  },
  {
    slug: "trackr",
    number: "02",
    name: "Trackr",
    category: "Job Application Tracker",
    description:
      "A job-search workspace I built to keep applications, progress, and follow-ups organized.",
    problem:
      "I struggled to remember where I applied, track application progress, and follow up on opportunities. I built Trackr to manage the job search in one organized place.",
    role: "Full-Stack Developer — Solo Project",
    contribution:
      "Designed and developed Trackr solo across the frontend and backend.",
    technologies: [
      "React.js",
      "Express.js",
      "GPT APIs",
      "Claude AI",
      "Framer Motion",
    ],
    challenge:
      "Organizing applications, statuses, interview information, and follow-ups without making the experience complicated.",
    solution:
      "Created a centralized job-search experience for organizing applications and monitoring progress.",
    image: "/project-assets/trackr-dashboard.png",
    imageAlt: "TrackR job application tracker landing page",
    layout: "text-first-wide-image",
    live: "https://trackr-sepia.vercel.app/",
    gallery: [
      {
        src: "/project-assets/trackr-dashboard.png",
        alt: "TrackR job application tracking interface",
        caption: "Application tracker",
      },
    ],
  },
  {
    slug: "xlar-ai",
    number: "03",
    name: "Xlar AI",
    category: "AI Summarization",
    description:
      "A summarization interface for lengthy videos, PDFs, and web pages.",
    problem:
      "As a student, I found it time-consuming to search lengthy videos, PDFs, and web pages for important information. Xlar AI aims to make long-form content easier to understand without manually consuming every detail.",
    role: "Frontend Engineer",
    contribution:
      "Focused on a clean, accessible frontend for presenting the product's summarization capabilities.",
    technologies: ["React.js", "GPT APIs"],
    challenge:
      "Making AI summarization easy to understand and use across different content types.",
    solution:
      "Designed a straightforward interface that communicates the summarization workflow clearly.",
    image: "/project-assets/xlar-home.png",
    imageAlt: "Xlar AI summarization product landing page",
    layout: "feature",
    live: "https://xlar-nu.vercel.app/",
    gallery: [
      {
        src: "/project-assets/xlar-home.png",
        alt: "Xlar AI landing page introducing its summarization product",
        caption: "Product landing page",
      },
      {
        src: "/project-assets/xlar-mobile.png",
        alt: "Xlar AI mobile landing page",
        caption: "Mobile landing page",
      },
      {
        src: "/project-assets/xlar-dashboard.png",
        alt: "Xlar AI dashboard with document, link, and saved-summary actions",
        caption: "Summaries workspace",
      },
    ],
  },
];

export const projectsBySlug = Object.fromEntries(
  projects.map((project) => [project.slug, project]),
);
