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
    siteTitle: "Arman Suri · IT Infrastructure & Electronics",
    description:
      "Portfolio of Arman Suri, IT Officer at Advance Group and ECE graduate working in IT infrastructure and networking, building skills in AI automation, embedded systems and IoT.",
    year: "2026",
    chapterPrefix: "Chapter",
    portfolioVersion: "v2.0",
    builtWith: "HTML5 · CSS3 · Vanilla JS",
  },

  profile: {
    brandLabel: "ARMAN SURI",
    firstName: "Arman",
    fullName: "ARMAN SURI",
    role: "IT Officer · ECE Graduate · Infrastructure & IoT",
    shortLocation: "Dhaka, BD",
    terminalUser: "arman@suri:~$",
    terminalRole: "it_infrastructure_and_electronics",
    availability: "Open to IT, electronics & IoT",
    tagline:
      "I keep office networks and servers running at Advance Group, and I am building my skills in AI automation, embedded systems and IoT.",
    avatar: "photo.webp",
    avatarFallback: "photo.jpg",
    resumeUrl: "#contact", // Replace with "assets/resume.pdf" or Google Drive link
    githubUsername: "armansuri04",
    email: "ar016844@gmail.com", // Hidden in terminal until clicked ("cat contact.sh")
    socials: {
      github: "https://github.com/armansuri04",
      linkedin: "",
      instagram: "",
      facebook: "",
      website: "",
    },
  },

  heroStats: [
    { value: "5+", label: "Core Projects" },
    { value: "ECE", label: "BSc Graduate" },
    { value: "2026", label: "Active Year" },
    { value: "LIVE", label: "GitHub Sync", isGithubRepos: true },
  ],

  origin: {
    quote: "I learn best by building things and testing them.",
    paragraphs: [
      `I'm <strong>Arman Suri</strong>, an <strong>IT Officer at Advance Group</strong> and a graduate in <strong>Electronics and Communication Engineering</strong> from the Institute of Science and Technology, Dhanmondi 27, Dhaka.`,
      `Day to day, I handle IT infrastructure and network administration — keeping office networks, MikroTik routers, Windows Server / Active Directory environments, biometric systems, and VoIP/PBX telephony reliable and secure.`,
      `Alongside infrastructure work, I am actively building hands-on skills in <strong>AI automation</strong>, <strong>embedded electronics</strong>, <strong>IoT</strong>, circuit simulation, and PCB design.`,
    ],
    facts: [
      { label: "Location", value: "Dhaka, Bangladesh" },
      { label: "Current Role", value: "IT Officer · Advance Group" },
      { label: "Education", value: "BSc in ECE · IST, Dhanmondi 27" },
      { label: "Focus", value: "Networking · Systems · AI & IoT" },
    ],
    highlights: [
      {
        eyebrow: "Flagship Build",
        title: "Smart Cradle (Arduino)",
        text: "Automated baby cradle with wet detection alerts, relay-controlled fan cooling, and cry-triggered servo swinging built with Arduino Uno.",
        accent: "blue",
      },
      {
        eyebrow: "Currently Working On",
        title: "AI Automation",
        text: "Exploring practical AI automation workflows alongside day-to-day IT infrastructure and network administration.",
        accent: "green",
      },
      {
        eyebrow: "Building Foundations",
        title: "Embedded · IoT · PCB",
        text: "Growing deeper into embedded electronics, IoT systems, circuit simulation, and hands-on PCB work.",
        accent: "slate",
      },
    ],
  },

  skillTiers: [
    {
      tier: "S",
      label: "Networking",
      subtitle: "Core production infrastructure & routing",
      skills: [
        "MikroTik RouterOS",
        "NAT & DHCP",
        "Firewall & VPN",
        "Bandwidth Queues",
        "PPPoE & Hotspot",
        "DNS Blocking",
      ],
    },
    {
      tier: "A",
      label: "Systems & Office Tech",
      subtitle: "Servers, virtualization, telephony & biometrics",
      skills: [
        "Windows Server",
        "Active Directory",
        "Group Policy",
        "File Services",
        "Hyper-V",
        "Docker",
        "ZKTeco Biometric Systems",
        "VoIP / PBX (Issabel, Elastix)",
      ],
    },
    {
      tier: "B",
      label: "Building / Learning",
      subtitle: "Actively exploring & testing",
      skills: [
        "AI Automation",
        "Arduino & C/C++",
        "Embedded Electronics",
        "IoT Systems",
        "Circuit Simulation",
        "PCB Work",
      ],
    },
  ],

  projects: [
    {
      id: "smart-cradle",
      featured: true,
      category: "Embedded",
      eyebrow: "Featured Build · Arduino Uno",
      title: "Smart Cradle",
      summary:
        "An automated baby cradle built around an Arduino Uno and programmed in the Arduino IDE — combining wet detection, automatic temperature control, and cry-response rocking.",
      problem:
        "Manual monitoring of infant comfort, wetness, and crying is tiring and error-prone during busy or late-night hours.",
      solution:
        "Integrated three sensor-actuator loops on an Arduino Uno: a wet sensor triggers sound & light alerts, a temperature sensor drives a cooling fan through a relay, and a sound sensor detects crying to swing the cradle via a servo motor.",
      tradeoffs:
        "Built independently as a practical hardware prototype prioritizing reliability, simple wiring, and clear sensor feedback using C/C++ on Arduino.",
      metrics: [
        { value: "3 Loops", label: "Sensor Systems" },
        { value: "Solo", label: "Built & Coded" },
        { value: "Uno", label: "Arduino Core" },
      ],
      tags: ["Arduino Uno", "C/C++", "Sensors", "Servo", "Relay"],
      githubUrl: "https://github.com/armansuri04",
      liveUrl: "",
      visualLabel: "ARDUINO · IOT PROTOTYPE",
      accentColor: "#38bdf8",
    },
    {
      id: "office-router-build",
      featured: false,
      category: "Networking",
      eyebrow: "Networking · MikroTik",
      title: "Office Router Build",
      summary:
        "Configured a MikroTik RB450Gx4 from scratch in a lab before the office cutover: firewall, VPN, bandwidth queues, and hotspot.",
      problem:
        "Needed to prepare and validate a brand-new office router without disturbing the live production network.",
      solution:
        "Built, tested, and verified firewall rules, VPN access, bandwidth queues, and hotspot policies in an isolated lab before cutover.",
      tradeoffs:
        "Staging in the lab took extra prep time up front, but prevented office downtime during the final swap.",
      metrics: [
        { value: "RB450Gx4", label: "Hardware" },
        { value: "Zero", label: "Live Disruption" },
      ],
      tags: ["MikroTik", "Firewall", "VPN", "Queues", "Hotspot"],
      githubUrl: "https://github.com/armansuri04",
      liveUrl: "",
      visualLabel: "NETWORKING LAB",
      accentColor: "#22c55e",
    },
    {
      id: "pbx-migration",
      featured: false,
      category: "Systems",
      eyebrow: "VoIP · Linux PBX",
      title: "PBX Migration Troubleshooting",
      summary:
        "Diagnosed and resolved IP phone registration failures after migrating from Elastix to Issabel 5 by tracing Fail2Ban blocks.",
      problem:
        "IP phones could not register after completing the office migration from Elastix to Issabel 5.",
      solution:
        "Traced the root cause to Fail2Ban automatically banning internal phone IPs and fixed it by whitelisting the local office subnet.",
      tradeoffs:
        "Balanced security with availability by whitelisting only the trusted internal LAN subnet instead of disabling Fail2Ban entirely.",
      metrics: [
        { value: "Issabel 5", label: "Target PBX" },
        { value: "Fixed", label: "Root Cause" },
      ],
      tags: ["VoIP", "Linux PBX", "Issabel", "Elastix", "Fail2Ban"],
      githubUrl: "https://github.com/armansuri04",
      liveUrl: "",
      visualLabel: "VOIP TROUBLESHOOTING",
      accentColor: "#a78bfa",
    },
    {
      id: "pihole-docker",
      featured: false,
      category: "Systems",
      eyebrow: "Docker · DNS",
      title: "Ad Blocking with Pi-hole",
      summary:
        "Ran Pi-hole in a Docker container to block advertising and tracking domains at the DNS level across the network.",
      problem:
        "Unwanted ad and tracker domains consume bandwidth and clutter browsing across connected devices.",
      solution:
        "Deployed Pi-hole inside Docker as a lightweight DNS sinkhole for centralized, network-wide ad blocking.",
      tradeoffs:
        "Containerizing Pi-hole made updates and rollback simple while keeping DNS filtering fast and low-overhead.",
      metrics: [
        { value: "DNS", label: "Level Filtering" },
        { value: "Docker", label: "Containerized" },
      ],
      tags: ["Docker", "Pi-hole", "DNS", "Networking"],
      githubUrl: "https://github.com/armansuri04",
      liveUrl: "",
      visualLabel: "DOCKER · DNS",
      accentColor: "#f59e0b",
    },
    {
      id: "active-directory",
      featured: false,
      category: "Systems",
      eyebrow: "Windows Server",
      title: "Active Directory Practice",
      summary:
        "Hands-on lab work covering domain setup, organisational units, user accounts, group policies, and file server quotas.",
      problem:
        "Managing users, permissions, and storage consistently across multiple office machines requires centralized control.",
      solution:
        "Practiced full Active Directory structure with OUs, GPO deployment, role-based user setup, and file server quota enforcement.",
      tradeoffs:
        "Focused on clean, maintainable OU hierarchy and standard policies to keep future troubleshooting straightforward.",
      metrics: [
        { value: "AD + GPO", label: "Core Scope" },
        { value: "Quotas", label: "File Server" },
      ],
      tags: ["Windows Server", "Active Directory", "Group Policy", "File Services"],
      githubUrl: "https://github.com/armansuri04",
      liveUrl: "",
      visualLabel: "WINDOWS SERVER",
      accentColor: "#38bdf8",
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
      html_url: "https://github.com/armansuri04/My_Portfolio",
      updated_at: "2026-12-24T00:00:00Z",
    },
  ],

  assistant: {
    botName: "arman's.ai",
    subtitle: "Grounded strictly in js/data.js · Offline Ready",
    greeting:
      "Hi! I'm the assistant for Arman Suri's portfolio. Ask me about his IT infrastructure experience, projects (like Smart Cradle or MikroTik), skills, education, or how to reach him.",
    suggestedPrompts: [
      "What's his strongest project?",
      "What are his networking & system skills?",
      "Where did he study?",
      "How can I contact him?",
    ],
  },

  sideQuest: {
    title: "Focus & Lab Notes",
    description:
      "Topics and tools I actively explore outside routine office operations — customize these cards anytime inside js/data.js.",
    filters: ["All", "Learning", "Hardware", "Tools"],
    items: [
      {
        title: "AI Automation",
        creator: "Active Focus",
        category: "Learning",
        rating: "Now",
        mood: "Workflow",
        note: "Building practical automations to streamline repetitive IT and everyday tasks.",
        color: "linear-gradient(135deg, #1d4ed8, #0f172a)",
      },
      {
        title: "Embedded Electronics",
        creator: "Arduino & Beyond",
        category: "Hardware",
        rating: "Lab",
        mood: "Build",
        note: "Hands-on testing with microcontrollers, sensors, relays, and servo actuators.",
        color: "linear-gradient(135deg, #047857, #0f172a)",
      },
      {
        title: "IoT Systems",
        creator: "Connected Devices",
        category: "Hardware",
        rating: "Lab",
        mood: "Explore",
        note: "Connecting real-world sensors and hardware prototypes with reliable networks.",
        color: "linear-gradient(135deg, #0284c7, #111827)",
      },
      {
        title: "Circuit Simulation & PCB",
        creator: "Electronics Design",
        category: "Learning",
        rating: "Next",
        mood: "Design",
        note: "Simulating circuits before soldering and growing into custom PCB layout work.",
        color: "linear-gradient(135deg, #581c87, #09090b)",
      },
      {
        title: "MikroTik & Docker Lab",
        creator: "Home / Office Lab",
        category: "Tools",
        rating: "Daily",
        mood: "Infra",
        note: "Testing router rules, DNS filtering with Pi-hole, and services before cutover.",
        color: "linear-gradient(135deg, #334155, #0f172a)",
      },
      {
        title: "Portable Web Portfolio",
        creator: "HTML · CSS · JS",
        category: "Tools",
        rating: "Live",
        mood: "Web",
        note: "Zero-build site structure ready for GitHub Pages, cPanel, or WordPress.",
        color: "linear-gradient(135deg, #b91c1c, #1e1b4b)",
      },
    ],
  },

  terminal: {
    introLine:
      "Open to talking about IT infrastructure, networking, electronics, and IoT. Drop a line.",
    decryptHint: "click cat contact.sh to decrypt",
  },
};
