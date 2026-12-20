export const site = {
  name: "Aabhushan Dhakal",
  domain: "aabhushandhakal.com.np",
  url: "https://aabhushandhakal.com.np",
  title: "Aabhushan Dhakal | Backend-focused full-stack developer",
  description:
    "Portfolio of Aabhushan Dhakal, a computer science student and backend-focused full-stack developer working with TypeScript, Python, and Rust across web platforms, applied AI, and systems projects.",
  email: "aabhushan.dhakal.sgc@gmail.com",
  cvPath: "/aabhuCv.pdf",
  github: "https://github.com/aabhushanCD",
  linkedin: "https://www.linkedin.com/in/aabhushan-dhakal-7020b3226/",
} as const;

export const navLinks = [
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const hero = {
  nameLines: ["Aabhushan", "Dhakal"],
  positioning:
    "Backend-focused full-stack developer and computer science student. I build the parts of web applications that hold up: data models, APIs, authentication, and the services around them.",
  captionLabel: "Figure 1.",
  caption:
    "A sketch of how I think about an app: what it stores and how the parts connect. Most of the systems below start from this shape.",
} as const;

type BioParagraph =
  | { text: string }
  | { before: string; highlight: string; after: string };

export const about = {
  title: "About",
  deck: "Computer science student, building backend-first web applications.",
  paragraphs: [
    {
      text: "I'm Aabhushan Dhakal, a computer science student and full-stack developer. I work mainly with TypeScript, Python, and Rust, and I spend most of my time on the backend: data models, REST APIs, authentication, background jobs, and realtime services.",
    },
    {
      before: "Recent work includes ",
      highlight: "SPIMS",
      after:
        ", a pharmacy inventory system built around batch tracking, expiry risk, and reorder recommendations, and CamBridge, an Android-to-Windows camera bridge written across Kotlin, Rust, and Tauri.",
    },
    {
      text: "Alongside that, I'm studying data structures and algorithms, network security, and DevOps. My goal is to become a backend and DevOps engineer who builds reliable, secure systems.",
    },
  ] satisfies BioParagraph[],
  imagePath: "/aabhushan-dhakal.jpg",
  imageAlt: "Aabhushan Dhakal",
  imageCaption: "Aabhushan Dhakal",
  stackTitle: "Stack",
  stackGroups: [
    {
      label: "Languages",
      tools: [
        "JavaScript (ES6+)",
        "TypeScript",
        "Python",
        "Rust",
        "Kotlin",
        "C / C++",
        "C#",
      ],
    },
    {
      label: "Frameworks & runtimes",
      tools: [
        "React.js",
        "Next.js",
        "Node.js",
        "NestJS",
        "Django",
        "FastAPI",
        "Tauri 2",
        ".NET",
      ],
    },
    {
      label: "Data & messaging",
      tools: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
        "SQLite",
        "Socket.IO",
      ],
    },
  ],
} as const;

export const projectsSection = {
  title: "Projects",
  deck:
    "A record of web platforms, applied AI, and systems I've built, with working links where they exist.",
  indexLabel: "All projects",
  featuredLabel: "Selected case files",
  groups: [
    { id: "web", title: "Web platforms" },
    { id: "ai", title: "AI & automation" },
    { id: "tools", title: "Systems & tools" },
  ],
} as const;

export type ProjectLinkKind = "live" | "preview" | "source";
export type ProjectGroupId = "web" | "ai" | "tools";

export type ProjectLink = {
  kind: ProjectLinkKind;
  label: string;
  href: string;
};

export type ProjectStatus = {
  label: string;
  note?: string;
};

export type ProjectFigure = {
  caption: string;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  diagram?: "cambridge";
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  highlights?: string[];
  stack: string[];
  status: ProjectStatus;
  links: ProjectLink[];
  sourceNote?: string;
  figure?: ProjectFigure;
  featured?: boolean;
  group?: ProjectGroupId;
};

export const projects: Project[] = [
  {
    slug: "spims",
    title: "SPIMS",
    tagline:
      "Pharmacy inventory built around batches, expiry dates, and reorder risk.",
    summary:
      "A full-stack pharmacy inventory system that replaces fixed low-stock thresholds with batch-level tracking, expiry monitoring, and demand-aware reorder recommendations.",
    highlights: [
      "Models stock by medicine batch, with FEFO sales, expiry monitoring, and reorder suggestions based on sales, lead time, and safety stock.",
      "Covers purchasing, suppliers, sales invoices, payments, refunds, reports, and role-based access.",
      "Backed by automated API and UI tests, OpenAPI documentation, and a multi-stage quality gate.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "TanStack Query",
      "Express 5",
      "MongoDB",
      "Redis",
      "JWT",
    ],
    status: { label: "Live demo" },
    links: [
      {
        kind: "live",
        label: "Live demo",
        href: "https://spims-rmuk.vercel.app/",
      },
      {
        kind: "source",
        label: "Source on GitHub",
        href: "https://github.com/aabhushanCD/spims",
      },
    ],
    figure: {
      caption:
        "SPIMS dashboard with reorder recommendations and revenue analytics.",
      image: {
        src: "/projects/spims-dashboard.webp",
        width: 1200,
        height: 580,
        alt: "SPIMS dashboard showing reorder recommendations on the left and a revenue analytics chart on the right.",
      },
    },
    featured: true,
  },
  {
    slug: "cambridge",
    title: "CamBridge",
    tagline:
      "Use an Android phone as a Windows webcam, without a cloud service.",
    summary:
      "A bridge that lets an Android phone act as a webcam on Windows over USB, Wi-Fi, or a phone-hosted hotspot, with no account or third-party driver.",
    highlights: [
      "Phase 6 verified on a physical phone: 1440×1080 at about 30 fps over USB, Wi-Fi, and phone-hosted hotspot.",
      "Hardware H.264 on the phone, a Rust streaming core, a Tauri 2 desktop shell, and fragmented MP4 recording that survives a hard process kill.",
      "Still in progress: a Windows virtual-camera device for Zoom, Teams, and OBS, plus live audio monitoring.",
    ],
    stack: [
      "Rust",
      "Tauri 2",
      "React",
      "TypeScript",
      "Kotlin",
      "Android",
      "Protobuf",
    ],
    status: {
      label: "In progress",
      note: "Phase 6 complete. Private case study.",
    },
    links: [],
    sourceNote: "Private repository. Architecture walkthrough available on request.",
    figure: {
      caption:
        "CamBridge Phase 6 path: Android capture and H.264 encoding stream to a Rust desktop core over USB, Wi-Fi, or a phone-hosted hotspot.",
      diagram: "cambridge",
    },
    featured: true,
  },
  {
    slug: "aashrya",
    title: "Aashrya",
    tagline: "A care marketplace connecting care seekers and caretakers.",
    summary:
      "A multi-role care marketplace with workspaces for care seekers, caretakers, and administrators. The React frontend and Django REST backend are under active development.",
    highlights: [
      "Role-based workspaces cover care vacancies, applications, caretaker profiles, document verification, and admin review.",
      "React 19 and TypeScript on the frontend; Django REST, PostgreSQL, Redis, and Celery on the backend, with an OpenAPI schema.",
      "Agreements, reviews, payments and escrow, messaging, and notifications are still in progress; the hosted link is an interface preview.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "TanStack Query",
      "Django 6",
      "Django REST",
      "PostgreSQL",
      "Redis",
      "Celery",
    ],
    status: {
      label: "In development",
      note: "Team project of five. Interface preview; backend runtime is not yet verified.",
    },
    links: [
      {
        kind: "preview",
        label: "Interface preview",
        href: "https://v0-aashram-lfc.vercel.app/",
      },
      {
        kind: "source",
        label: "Source on GitHub",
        href: "https://github.com/aabhushanCD/aashrya-LFC",
      },
    ],
    figure: {
      caption:
        "Aashrya landing page for the care marketplace, with separate entry points for care seekers and caretakers.",
      image: {
        src: "/projects/aashrya-home.webp",
        width: 1200,
        height: 750,
        alt: "Aashrya landing page with the headline Care that fits your family and sample care vacancy cards.",
      },
    },
    featured: true,
  },
  {
    slug: "social-media",
    title: "Social Media Platform",
    tagline: "Posts, friends, realtime messaging, and calls in one social app.",
    summary:
      "A full-stack social platform with a media feed, comments, friend requests, one-to-one messaging, notifications, profiles, and audio or video calls.",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS 4",
      "Express 5",
      "TypeScript",
      "MongoDB",
      "Socket.IO",
      "Cloudinary",
    ],
    status: {
      label: "Live prototype",
      note: "Early MVP; branding and production hardening are still in progress.",
    },
    links: [
      {
        kind: "live",
        label: "Live prototype",
        href: "https://app-wine-nine.vercel.app/",
      },
      {
        kind: "source",
        label: "Source on GitHub",
        href: "https://github.com/aabhushanCD/social-media",
      },
    ],
    group: "web",
  },
  {
    slug: "chat-application",
    title: "Chat Application",
    tagline: "One-to-one realtime messaging with presence and image sharing.",
    summary:
      "A realtime chat app with JWT cookie authentication, online presence, image messages, profile settings, and a separate React client and Socket.IO server.",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Socket.IO",
      "Express",
      "MongoDB",
      "Cloudinary",
    ],
    status: { label: "Source only" },
    links: [
      {
        kind: "source",
        label: "Source on GitHub",
        href: "https://github.com/aabhushanCD/chatApp",
      },
    ],
    group: "web",
  },
  {
    slug: "e-commerce-platform",
    title: "E-commerce Platform",
    tagline:
      "Multi-role storefront with catalog, checkout, orders, and Khalti payments.",
    summary:
      "An e-commerce platform with customer, seller, and admin workspaces covering products, categories, carts, wishlists, addresses, checkout, orders, and Khalti payment verification.",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS 4",
      "Zustand",
      "TanStack Query",
      "Express 5",
      "MongoDB",
      "Khalti",
    ],
    status: {
      label: "Source only",
      note: "Runs locally with Docker Compose; no hosted demo yet.",
    },
    links: [
      {
        kind: "source",
        label: "Source on GitHub",
        href: "https://github.com/aabhushanCD/Ecommerce-app",
      },
    ],
    group: "web",
  },
  {
    slug: "edupal-lms",
    title: "EduPal LMS",
    tagline:
      "Final-year learning platform with courses, quizzes, payments, and discussions.",
    summary:
      "A learning management system built by a three-person team as a final-year project, covering courses, lectures, quizzes, assignments, progress tracking, payments, ratings, discussion threads, and chat.",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS 4",
      "React Router",
      "Express 5",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "eSewa",
    ],
    status: {
      label: "Final-year team project",
      note: "Three contributors. Source available on request.",
    },
    links: [],
    group: "web",
  },
  {
    slug: "interview-evaluation-ai",
    title: "Interview Evaluation AI",
    tagline:
      "Turns a resume and job description into an interview preparation report.",
    summary:
      "An AI interview-preparation tool that parses a resume PDF and a job description, then returns a match score, likely technical and behavioral questions with suggested answers, skill gaps, and a day-by-day study plan.",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS 4",
      "Express 5",
      "MongoDB",
      "Groq",
      "Zod",
      "pdf-parse",
    ],
    status: {
      label: "Source only",
      note: "Requires your own Groq API key and a local backend.",
    },
    links: [
      {
        kind: "source",
        label: "Source on GitHub",
        href: "https://github.com/aabhushanCD/interview-evaluation-AI",
      },
    ],
    group: "ai",
  },
  {
    slug: "cafe-qr-ordering",
    title: "Café QR Ordering",
    tagline:
      "Phone-based table ordering with a live kitchen board over WebSockets.",
    summary:
      "A single-laptop cafe service: guests scan a table QR code to order from their phone without an account, while staff update a live kitchen board and track orders over WebSockets.",
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy 2.0",
      "SQLite",
      "WebSockets",
      "Vanilla JS",
    ],
    status: {
      label: "Source only",
      note: "Includes 81 automated tests, including WebSocket coverage.",
    },
    links: [
      {
        kind: "source",
        label: "Source on GitHub",
        href: "https://github.com/aabhushanCD/cafe",
      },
    ],
    group: "tools",
  },
  {
    slug: "payroll",
    title: "Payroll",
    tagline:
      "Nepali payroll calculations for SSF, TDS, allowances, and payslips.",
    summary:
      "A full-stack payroll system following Nepali payroll rules, with progressive TDS, SSF, an in-house security fund, advances, reimbursements, dynamic allowances, and generated payslips.",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS 4",
      "TanStack Query",
      "Express 5",
      "MongoDB",
    ],
    status: {
      label: "Live demo",
      note: "Seeded with dummy employee data.",
    },
    links: [
      {
        kind: "live",
        label: "Live demo",
        href: "https://payroll-three-mocha.vercel.app/",
      },
      {
        kind: "source",
        label: "Source on GitHub",
        href: "https://github.com/aabhushanCD/payroll",
      },
    ],
    group: "tools",
  },
];

export const contact = {
  title: "Contact",
  deck: "Open to opportunities and collaborations.",
  line: "The fastest way to reach me is email.",
  copiedLabel: "Copied to clipboard",
  copyLabel: "Copy email",
  copyError: "Couldn't copy. Select the address above.",
} as const;
