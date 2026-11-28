/* ============================================================================
   DIVYANSHU KUMAR — PORTFOLIO DATA & CONTENT
   ============================================================================
   Edit any string, skill, project, or link below and refresh index.html.
   ============================================================================ */

window.PORTFOLIO_DATA = {
  identity: {
    name: "Divyanshu Kumar",
    brandName: "Divyanshu Kumar",
    role: "1st-Year B.Tech · CSE (Data Science) · SOIT, RGPV Bhopal",
    tagline:
      "Building strong CS fundamentals, offline Python tools, and the discipline to go the distance.",
    bio:
      "I'm Divyanshu Kumar — originally from Jabalpur, Madhya Pradesh, and currently pursuing a B.Tech in Computer Science & Engineering (Data Science) at SOIT, RGPV Bhopal (2026–2030). I chose Data Science deliberately as the mathematical and systems base for AI. Right now, my focus is clear: master core CS fundamentals, start early on GATE CS (aiming for an IIT M.Tech or a PSU engineering role), build practical Python automation scripts, and sharpen my stage confidence and communication.",
    pageTitle: "Divyanshu Kumar — Portfolio",
    metaDescription:
      "Portfolio of Divyanshu Kumar, 1st-year B.Tech CSE (Data Science) student at SOIT, RGPV Bhopal."
  },

  navigation: [
    { label: "Intro", href: "#intro" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Academics", href: "#academics" },
    { label: "Beyond", href: "#beyond" },
    { label: "Contact", href: "#contact" }
  ],

  interests: [
    "Core CS & Systems",
    "Automation Scripting",
    "Android & Custom ROMs (ADB)",
    "GATE CS Preparation",
    "Strength Training (since Class 10)",
    "Football",
    "Chess",
    "Web Novels & Technical Docs",
    "Anime & Gaming"
  ],

  snapshot: [
    { label: "Institute", value: "SOIT, RGPV Bhopal" },
    { label: "Batch", value: "2026–2030" },
    { label: "Hometown", value: "Jabalpur, MP" },
    { label: "Target", value: "GATE CS · IIT M.Tech / PSU" }
  ],

  /* Strict honesty rule: only list Python, C, C++ (Foundational), and HTML under Languages */
  skills: {
    technicalGroups: [
      {
        label: "Languages",
        items: ["Python", "C", "C++ (Foundational)", "HTML"]
      },
      {
        label: "Tools & Systems",
        items: [
          "Git & GitHub",
          "Linux",
          "ADB (Android Debug Bridge)",
          "Android Custom ROMs"
        ]
      },
      {
        label: "Workflows & Data",
        items: ["AI-Assisted Development", "Automation Scripting", "JSON & SQLite"]
      }
    ],
    honestyNote:
      "Note: CSS and JavaScript were built using AI-assisted workflows and are intentionally omitted from my personal skill list.",
    creativeGroups: [
      {
        label: "Thinking & Building",
        items: ["Logical Problem Solving", "Rapid UI Prototyping", "Structured Writing"]
      },
      {
        label: "Communication & Teamwork",
        items: ["Technical Presentation", "Effective Communication", "Team Collaboration"]
      },
      {
        label: "Execution & Ownership",
        items: ["Project Coordination", "Time Management", "Adaptability"]
      }
    ],
    creativeFocusNote:
      "Focus: Pairing analytical depth with clear stage communication and reliable team execution."
  },

  projects: [
    {
      id: "sahayak",
      filterGroup: "hackathon-physics",
      featured: true,
      meta: "Smart India Hackathon 2026 · SIH26092 · Team Outlyers",
      title: "SAHAYAK",
      oneLiner:
        "AI-driven government scheme discovery and eligibility matching prototype for marginalized entrepreneurs.",
      description:
        "Built with Team Outlyers to tackle a practical bottleneck: first-time and marginalized entrepreneurs often miss government support because scheme rules are buried in complex documentation. Worked on the system flow, eligibility-matching concept, and pitch architecture to turn scattered criteria into a clear, guided workflow.",
      tags: ["AI Matching Concept", "System Flow", "Hackathon Prototype"],
      visualType: "svg-sahayak",
      highlights: [
        "Structured scattered eligibility rules into a guided entrepreneur profile flow.",
        "Co-designed the conceptual matching pipeline and technical pitch deck for SIH26092."
      ]
    },
    {
      id: "pendulum-wave",
      filterGroup: "hackathon-physics",
      featured: false,
      meta: "Engineering Physics · Semester I · Group Hardware Build",
      title: "Pendulum Wave Apparatus (SHM)",
      oneLiner:
        "Eight graduated suspended pendulums calibrated to demonstrate Simple Harmonic Motion and wave phase coherence.",
      description:
        "First-semester group engineering build translating oscillation equations into live physical motion. Calculated stepped string lengths from SHM period formulas so all eight pendulums transition smoothly through traveling waves, standing patterns, and alternating phases before resynchronizing at the target cycle.",
      tags: ["SHM Physics", "Precision Calibration", "Hardware Build"],
      visualType: "svg-pendulum",
      highlights: [
        "Derived individual pendulum lengths from T = 2π√(L/g) for synchronized cycle resets.",
        "Assembled, calibrated, and presented live phase mechanics for Semester I evaluation."
      ]
    },
    {
      id: "god-scraper",
      filterGroup: "python-utils",
      featured: false,
      meta: "Personal Build · Python Archiver · SQLite + HTML",
      title: "The God Scraper (GS)",
      oneLiner:
        "Offline Instagram chat archiving script exporting conversations into standalone HTML and SQLite.",
      description:
        "Built to preserve full chat histories locally without depending on cloud access or fragile third-party apps. Archives messages, timestamps, photos, videos, and audio clips into clean, self-contained HTML files backed by a structured SQLite database.",
      tags: ["Python", "SQLite", "Offline HTML", "Automation"],
      visualType: "code-gs",
      highlights: [
        "Dual-format export pipeline writing both queryable SQLite tables and standalone HTML logs.",
        "Preserves media attachments (photos, videos, voice clips) alongside exact timestamps."
      ]
    },
    {
      id: "gsv-viewer",
      filterGroup: "python-utils",
      featured: false,
      meta: "Personal Build · Interactive Local Viewer",
      title: "The GSV (God Scraper Viewer)",
      oneLiner:
        "Clean offline reader for navigating large scraped chat archives effortlessly.",
      description:
        "Companion local viewer built to browse multi-file chat archives smoothly—featuring fast scrolling, multi-chat switching, adjustable text sizing, readability controls, and structured local export options.",
      tags: ["Archive Viewer", "UX Controls", "Local-First"],
      visualType: "svg-gsv",
      highlights: [
        "Supports smooth scrolling across long conversations and quick switching between chats.",
        "Includes text-size scaling and local export controls tailored for readability."
      ]
    },
    {
      id: "combiner",
      filterGroup: "python-utils",
      featured: false,
      meta: "Personal Build · JSON Merge Pipeline",
      title: "Combiner",
      oneLiner:
        "Deduplicating data utility that unifies old and new Instagram chat exports into one continuous archive.",
      description:
        "Utility script designed to stitch separate JSON message exports chronologically into a single master archive—preserving complete message history while automatically preventing duplicate entries.",
      tags: ["Python", "JSON Processing", "Deduplication"],
      visualType: "svg-combiner",
      highlights: [
        "Merges incremental exports with legacy archives while preserving chronological order.",
        "Deduplicates overlapping message timestamps so no entries repeat."
      ]
    }
  ],

  projectsBuildNote:
    "Note: My personal Python utilities (GS, GSV, Combiner) are currently offline local builds and have not been published to GitHub yet.",

  academics: [
    { value: "93%", label: "Class 10 Board Exams (2023)" },
    { value: "87.4%", label: "Class 12 PCM + IP (2025)" },
    {
      value: "91.3",
      label: "JEE Main percentile in my focused drop year"
    },
    {
      value: "245",
      label: "BITSAT score — qualified for Electrical branches, held out for Computer Science"
    },
    {
      value: "NDA",
      label: "Qualified the NDA written exam; opted for Computer Science engineering"
    }
  ],

  academicsFootnote:
    "Schooling (Class 5–12): St. Aloysius Senior Secondary School, Polipather, Jabalpur. Next milestone: GATE CS — targeting an M.Tech at a top IIT or a PSU engineering role.",

  beyondManifesto:
    "Don't settle for the surface version — pull the thread until the underlying logic makes sense, build what actually works, and keep raising the bar.",

  beyondCode: [
    {
      kicker: "01 · MINDSET",
      title: "Question the Surface",
      text:
        "I rarely stop at the first answer. Whether I'm debugging a script or shaping a hackathon architecture, I pull on the thread until I understand why it behaves that way — always asking what a feature actually solves that a basic version doesn't. Simple rule: be better always, don't give up."
    },
    {
      kicker: "02 · ORIGIN SPARK",
      title: "From VFX to Systems",
      text:
        "My curiosity for computers started early through gaming and wondering how Marvel VFX and game engines worked under the hood. That curiosity naturally turned hands-on: flashing Android custom ROMs, digging into ADB tools, exploring Linux, and writing offline Python scripts to fix real annoyances."
    },
    {
      kicker: "03 · DEEP WORK",
      title: "Journaling & Real Fundamentals",
      text:
        "I treat self-realization journaling as real productive work — stepping back to audit decisions objectively instead of running on autopilot. For core CS and GATE preparation, I prefer physical books and pen-and-paper problem solving over passive screen scrolling, while actively pushing myself to sharpen stage confidence and communication."
    },
    {
      kicker: "04 · OFF-SCREEN",
      title: "Strength, Strategy & Stories",
      text:
        "Consistency carries outside code too. I've kept a strength training mindset since Class 10, play football and chess for competitive edge, and unwind deliberately with long-form light novels and web novels, anime, gaming, and technical documentation."
    }
  ],

  contact: {
    heading: "Let's connect.",
    subtext:
      "Open to connecting with fellow engineering students, technical clubs, hackathon teammates, and anyone serious about building strong CS fundamentals.",
    email: "divyanshukumarp1@gmail.com",
    github: "https://github.com/Divyanshup1-master",
    linkedin: "https://www.linkedin.com/in/divyanshu-kumar-b41ba63a2/"
  },

  footer: {
    left: "Divyanshu Kumar · Jabalpur & Bhopal, India",
    right: "Pure HTML, CSS & Vanilla JS"
  }
};
