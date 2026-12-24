/**
 * =============================================================================
 * PORTFOLIO DATA CONFIG (Single Source of Truth)
 * -----------------------------------------------------------------------------
 * Edit ONLY this file to update your personal info, bio, stats, skills,
 * projects, side quest shelf, links, and Ask-Me assistant answers.
 *
 * Works seamlessly on:
 *   - GitHub Pages (zero build step)
 *   - cPanel public_html (just upload all files)
 *   - WordPress (easy to map to wp_localize_script / ACF later)
 * =============================================================================
 */

window.PORTFOLIO_DATA = {
  meta: {
    siteTitle: "Habibullah · Developer & ML Enthusiast",
    description:
      "Personal portfolio showcasing projects, skills, live GitHub activity, and interactive experiments.",
    year: "2026",
    chapterPrefix: "Chapter",
    portfolioVersion: "v1.0",
    builtWith: "HTML5 · CSS3 · Vanilla JS",
  },

  profile: {
    brandLabel: "HABIBULLAH",
    firstName: "Habibullah",
    fullName: "MD HABIBULLAH",
    role: "Developer · Problem Solver · Tech Enthusiast",
    shortLocation: "Bangladesh",
    terminalUser: "habibullah@dev:~$",
    terminalRole: "builder_and_learner",
    availability: "Open to opportunities",
    tagline:
      "Building clean web apps, practical software, and intelligent systems. Focused on writing maintainable code and shipping real projects.",
    // Local file path (e.g. "assets/profile.jpg") OR URL.
    // Falls back to GitHub avatar automatically if the image fails to load.
    avatar: "https://github.com/itmdhabibullah.png",
    avatarFallback: "https://github.com/itmdhabibullah.png",
    resumeUrl: "#contact", // Replace with "assets/resume.pdf" or Google Drive link
    githubUsername: "itmdhabibullah",
    email: "hello@example.com", // Hidden in terminal until clicked ("cat contact.sh")
    socials: {
      github: "https://github.com/itmdhabibullah",
      linkedin: "https://linkedin.com/in/your-username",
      instagram: "https://instagram.com/your-username",
      facebook: "https://facebook.com/your-username",
      website: "",
    },
  },

  heroStats: [
    { value: "4+", label: "Core Projects" },
    { value: "2026", label: "Active Year" },
    { value: "100%", label: "Open to Learn" },
    { value: "LIVE", label: "GitHub Sync", isGithubRepos: true },
  ],

  origin: {
    quote: "Building cool stuff, one clean commit at a time.",
    paragraphs: [
      `Hi, I'm <strong>MD Habibullah</strong> — a passionate developer and lifelong learner focused on turning ideas into clean, fast, and reliable digital products.`,
      `I enjoy working across modern web fundamentals, backend logic, and data-driven tools. My workflow stays grounded in simplicity: clean architecture, readable code, and zero unnecessary bloat so every project is easy to deploy and maintain on GitHub Pages, cPanel, or WordPress.`,
      `Update this Origin Story inside <code>js/data.js</code> whenever you're ready with your education, location, experience, languages, and personal story.`,
    ],
    facts: [
      { label: "Location", value: "Bangladesh" },
      { label: "Focus", value: "Web Dev · Python · AI/ML" },
      { label: "Status", value: "Building & Open to Collaborate" },
      { label: "Languages", value: "Bengali · English" },
    ],
    highlights: [
      {
        eyebrow: "Recently Shipped",
        title: "Portfolio v1.0",
        text: "A chapter-based, zero-build portfolio engineered for GitHub Pages now and effortless cPanel or WordPress migration later.",
        accent: "blue",
      },
      {
        eyebrow: "Currently Learning",
        title: "AI & Modern Backend",
        text: "Deepening hands-on skills in Python, API design, database modeling, and practical machine learning workflows.",
        accent: "green",
      },
      {
        eyebrow: "Building Foundations",
        title: "Systems · UI · Performance",
        text: "Practicing data structures, accessible UI architecture, and fast static/CMS deployment pipelines.",
        accent: "slate",
      },
    ],
  },

  skillTiers: [
    {
      tier: "S",
      label: "Proficient",
      subtitle: "Daily drivers & strongest fundamentals",
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Responsive Design",
        "Git & GitHub",
        "UI Architecture",
      ],
    },
    {
      tier: "A",
      label: "Intermediate",
      subtitle: "Comfortable building real projects with these",
      skills: [
        "Python",
        "SQL / MySQL",
        "REST APIs",
        "WordPress",
        "cPanel Deployment",
        "Data Structures",
      ],
    },
    {
      tier: "B",
      label: "Learning / Basics",
      subtitle: "Actively exploring & leveling up",
      skills: [
        "Machine Learning",
        "Pandas & NumPy",
        "FastAPI",
        "Docker",
        "TypeScript",
      ],
    },
  ],

  projects: [
    {
      id: "capstone-churn",
      featured: true,
      category: "ML / Data",
      eyebrow: "Featured Project · Placeholder Case Study",
      title: "Customer Insight & Analytics System",
      summary:
        "End-to-end analytics dashboard combining data preprocessing, predictive modeling, evaluation metrics, and an interactive web interface for single and batch reporting.",
      problem:
        "Replace this with the real problem your flagship project solves, who it helps, and why it mattered.",
      solution:
        "Built a modular pipeline separating data ingestion, core logic, and presentation so non-technical users can inspect results clearly.",
      tradeoffs:
        "Kept the frontend dependency-free and fast-loading while documenting clear steps for hosting on cPanel, VPS, or WordPress.",
      metrics: [
        { value: "99%", label: "Lighthouse Ready" },
        { value: "0 deps", label: "Zero Lock-in" },
        { value: "Live", label: "Editable Demo" },
      ],
      tags: ["Python", "Data Analysis", "Web UI", "REST API"],
      githubUrl: "https://github.com/itmdhabibullah",
      liveUrl: "",
      visualLabel: "FLAGSHIP PROJECT PREVIEW",
      accentColor: "#38bdf8",
    },
    {
      id: "project-portfolio",
      featured: false,
      category: "Web",
      eyebrow: "Web · Static / WP Ready",
      title: "Chapter-Based Developer Portfolio",
      summary:
        "Dark-slate editorial portfolio with live GitHub sync, Ctrl+K command palette, interactive terminal contact, local AI-style assistant, and floating dock.",
      problem:
        "Wanted a cinematic, high-impact portfolio that deploys directly on GitHub Pages and migrates cleanly to cPanel or WordPress.",
      solution:
        "Separated all content into a single js/data.js config with semantic HTML5, CSS custom properties, and vanilla JavaScript.",
      tradeoffs:
        "Avoided heavy frontend build tools so editing text or converting to a WordPress PHP theme takes minutes.",
      metrics: [
        { value: "100%", label: "Portable" },
        { value: "2 Themes", label: "Dark / Light" },
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "GitHub API"],
      githubUrl: "https://github.com/itmdhabibullah/My_Portfolio",
      liveUrl: "https://itmdhabibullah.github.io/My_Portfolio/",
      visualLabel: "PORTFOLIO SYSTEM",
      accentColor: "#22c55e",
    },
    {
      id: "project-wp-kit",
      featured: false,
      category: "CMS",
      eyebrow: "CMS · Client Ready",
      title: "Business Landing & WP Migration Kit",
      summary:
        "Clean, SEO-friendly responsive business template structured with modular header, hero, services, and footer partials for fast cPanel or WordPress setup.",
      problem:
        "Small businesses need fast, maintainable websites without bloated page builders or expensive hosting overhead.",
      solution:
        "Engineered reusable sections with semantic markup, clean CSS tokens, and lightweight interaction scripts.",
      tradeoffs:
        "Prioritized fast page loads and easy content editing over overly complex third-party widget suites.",
      metrics: [
        { value: "<1s", label: "Load Target" },
        { value: "Mobile", label: "First Layout" },
      ],
      tags: ["WordPress", "cPanel", "SEO", "Responsive"],
      githubUrl: "https://github.com/itmdhabibullah",
      liveUrl: "",
      visualLabel: "CMS / WEB KIT",
      accentColor: "#a78bfa",
    },
    {
      id: "project-cli-tool",
      featured: false,
      category: "Tools",
      eyebrow: "Automation · Utility",
      title: "Developer Productivity Toolkit",
      summary:
        "Collection of lightweight scripts and browser utilities designed to streamline file organization, reporting, and repetitive developer workflows.",
      problem:
        "Frequent small manual tasks during web and project deployments slow down iteration.",
      solution:
        "Built concise, reusable helpers that automate formatting, checks, and quick asset prep.",
      tradeoffs:
        "Kept tools self-contained and documented rather than packaging a heavy CLI framework.",
      metrics: [
        { value: "Fast", label: "Zero Setup" },
        { value: "Clean", label: "Modular Code" },
      ],
      tags: ["Python", "JavaScript", "Git", "Automation"],
      githubUrl: "https://github.com/itmdhabibullah",
      liveUrl: "",
      visualLabel: "TOOLKIT",
      accentColor: "#f59e0b",
    },
  ],

  githubFallbackRepos: [
    {
      name: "My_Portfolio",
      description:
        "Personal chapter-based portfolio site ready for GitHub Pages, cPanel, and WordPress migration.",
      language: "HTML",
      stargazers_count: 0,
      forks_count: 0,
      html_url: "https://github.com/itmdhabibullah/My_Portfolio",
      updated_at: "2026-12-24T00:00:00Z",
    },
  ],

  assistant: {
    botName: "habib's.ai",
    subtitle: "Grounded strictly in js/data.js · Offline Ready",
    greeting:
      "Hi! I'm the portfolio assistant. I only answer from the real info configured in this portfolio. Ask about skills, projects, availability, hosting, or contact details.",
    suggestedPrompts: [
      "What's your strongest project?",
      "What skills do you have?",
      "Can this move to cPanel / WP?",
      "How can I contact you?",
    ],
  },

  sideQuest: {
    title: "The Side Quest Shelf",
    description:
      "Books, anime, tools, or inspiring resources — swap these placeholder cards inside js/data.js with your own favorites.",
    filters: ["All", "Anime", "Books", "Tools"],
    items: [
      {
        title: "Clean Code",
        creator: "Robert C. Martin",
        category: "Books",
        rating: "9.2",
        mood: "Craft",
        note: "Practical habits for writing code other developers (and future you) can actually read.",
        color: "linear-gradient(135deg, #1d4ed8, #0f172a)",
      },
      {
        title: "Fullmetal Alchemist: B",
        creator: "Hiromu Arakawa",
        category: "Anime",
        rating: "9.6",
        mood: "Story",
        note: "Tight pacing, unforgettable character arcs, and equivalent exchange.",
        color: "linear-gradient(135deg, #b91c1c, #1e1b4b)",
      },
      {
        title: "Atomic Habits",
        creator: "James Clear",
        category: "Books",
        rating: "9.0",
        mood: "Mindset",
        note: "Small, consistent daily systems beat occasional bursts of motivation.",
        color: "linear-gradient(135deg, #047857, #0f172a)",
      },
      {
        title: "Attack on Titan",
        creator: "Hajime Isayama",
        category: "Anime",
        rating: "9.5",
        mood: "Intense",
        note: "World-building and mystery payoffs that reward paying close attention.",
        color: "linear-gradient(135deg, #334155, #0f172a)",
      },
      {
        title: "VS Code + Git",
        creator: "Daily Setup",
        category: "Tools",
        rating: "9.8",
        mood: "Workflow",
        note: "Minimal, keyboard-first setup for coding, previewing, and deploying fast.",
        color: "linear-gradient(135deg, #0284c7, #111827)",
      },
      {
        title: "Death Note",
        creator: "Tsugumi Ohba",
        category: "Anime",
        rating: "9.1",
        mood: "Strategy",
        note: "Pure mind-games and deductive tension from start to finish.",
        color: "linear-gradient(135deg, #581c87, #09090b)",
      },
    ],
  },

  terminal: {
    introLine:
      "Have a project to build, a site to migrate to WordPress/cPanel, or just want to connect? Drop a line.",
    decryptHint: "click cat contact.sh to decrypt",
  },
};
