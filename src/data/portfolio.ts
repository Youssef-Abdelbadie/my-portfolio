export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: "featured" | "in-progress" | "coming-soon";
  year: string;
  role: string;
  hook: string;
  caseStudy: {
    problem: string;
    solution: string;
    impact: string[];
  };
  techStack: string[];
  githubUrl?: string;
  githubIsPrivate?: boolean;
  githubDisabledLabel?: string;
  liveUrl?: string;
  liveUrlIsPlaceholder?: boolean;
  accentColor: string;
  accentGlow: string;
  mockupType: "autologic" | "amber-lab" | "violet-platform";
  image?: string;
}

export interface ExperienceItem {
  id: string;
  type: "work" | "volunteer" | "education";
  title: string;
  organization: string;
  period: string;
  location: string;
  badge?: string;
  highlights: string[];
  tech: string[];
}

export interface BentoHighlight {
  id: string;
  label: string;
  value: string;
  description: string;
  accent: "cyan" | "amber";
}

export interface TechCategory {
  id: string;
  title: string;
  items: string[];
}

export const portfolioData = {
  identity: {
    fullName: "Youssef Abdelbadea",
    firstName: "Youssef",
    lastName: "Abdelbadea",
    logoMark: "YA.",
    headline:
      "Building high-impact, interactive Full-Stack & 3D web experiences.",
    rotatingRoles: [
      "Full-Stack Web Developer",
      "Creative Front-End Engineer",
      "React & Next.js Specialist",
      "Interactive 3D Web Enthusiast",
    ],
    location: "Alexandria, Egypt",
    availability:
      "Final-Year CS Student · Open to Full-Stack & Front-End roles",
    profileImage: "/images/profile.jpg",
  },

  contact: {
    email: "youssefezzat993@gmail.com",
    phone: "(+20) 1094655214",
    github: "https://github.com/Youssef-Abdelbadie",
    linkedin: "https://www.linkedin.com/in/youssef-abdelbadea-0a943a355/",
    linkedinIsPlaceholder: false,
    cvPath: "/cv/Youssef_Abdelbadea.pdf",
    // TODO: Replace with your Web3Forms access key from https://web3forms.com/
    web3formsAccessKey: "b8578c9f-d674-4b76-ae7a-3af9c91665c0",
  },

  about: {
    bio: "I'm Youssef Abdelbadea, a final-year Systems, Industry, and Multimedia (SIM) student at Alexandria University and a passionate Full-Stack Developer specializing in React.js and modern JavaScript. I love bridging clean, scalable engineering with creative motion and interactive 3D web experiences. Always pushing my limits through hands-on building, problem-solving, and continuous learning.",
    bentoHighlights: [
      {
        id: "gpa",
        label: "Academic Standing",
        value: "3.47 / 4.0",
        description: "B.Sc. in SIM at Alexandria University (Class of 2027)",
        accent: "cyan",
      },
      {
        id: "depi",
        label: "Industry Training",
        value: "DEPI Alumni",
        description:
          "Software Engineering Intern — Digital Egypt Pioneers Initiative",
        accent: "amber",
      },
      {
        id: "focus",
        label: "Core Focus",
        value: "React, Next.js & 3D",
        description:
          "Interactive motion choreography, Three.js & scalable architecture",
        accent: "cyan",
      },
      {
        id: "location",
        label: "Base & Availability",
        value: "Alexandria, EG",
        description: "Available for Remote & On-site Full-Stack / Front-End roles",
        accent: "amber",
      },
    ] as BentoHighlight[],
    techStack: [
      {
        id: "frontend",
        title: "Frontend & Motion",
        items: [
          "React.js",
          "Next.js",
          "JavaScript (ES6+)",
          "Tailwind CSS",
          "HTML5",
          "CSS3",
          "Bootstrap",
          "Framer Motion",
          "GSAP",
          "Three.js / R3F",
        ],
      },
      {
        id: "backend",
        title: "Backend & Databases",
        items: ["Node.js", "MongoDB", "REST APIs"],
      },
      {
        id: "workflow",
        title: "Tools & Workflow",
        items: [
          "Git",
          "GitHub",
          "Component-Based Architecture",
          "Responsive Design",
        ],
      },
    ] as TechCategory[],
  },

  projects: [
    {
      id: "autologic",
      title: "AutoLogic",
      subtitle: "On-Demand Car Services",
      status: "featured",
      year: "2025",
      role: "Front-End Lead & UI Engineer",
      hook: "An interactive roadside assistance and car service web platform with live geolocation pin-dropping and real-time service tracking.",
      caseStudy: {
        problem:
          "Stranded drivers often struggle to communicate exact breakdown coordinates or track technician dispatch progress on clunky mobile web forms.",
        solution:
          "Built a responsive React.js front-end interface featuring one-tap Geolocation API pin-dropping, streamlined emergency service request flows, and REST API-powered real-time dispatch notifications.",
        impact: [
          "Implemented live Geolocation API coordinate capture and interactive map pin-dropping.",
          "Engineered modular, reusable React UI components for rapid service selection.",
          "Integrated back-end notification endpoints for real-time request status updates.",
        ],
      },
      techStack: [
        "React.js",
        "JavaScript (ES6+)",
        "Tailwind CSS",
        "Geolocation API",
        "REST APIs",
      ],
      githubUrl: "https://github.com/Youssef-Abdelbadie/autologic-car-services",
      // TODO: Replace with your deployed Live Demo URL
      liveUrl: "",
      liveUrlIsPlaceholder: true,
      accentColor: "#06b6d4",
      accentGlow: "rgba(6, 182, 212, 0.35)",
      mockupType: "autologic",
    },
    {
      id: "english-lms-platform",
      title: "English LMS Platform",
      subtitle: "Full-Stack Online Learning & Course Management Platform",
      status: "in-progress",
      year: "2026",
      role: "Full-Stack Developer",
      hook: "Built a full-stack English learning platform for an instructor featuring placement tests, free lesson previews, interactive quizzes, verifiable certificates with unique codes, an admin dashboard, and manual payment verification.",
      caseStudy: {
        problem:
          "Independent language instructors need a unified platform where students can assess their level via placement tests, preview free lessons, submit manual payments, and receive verifiable completion certificates without juggling multiple disconnected apps.",
        solution:
          "Built a full-stack English learning platform featuring placement tests, free lesson previews, interactive quizzes, verifiable certificates with unique codes, an admin dashboard, and manual payment verification—engineered with MongoDB Atlas, Cloudinary media management, and YouTube embeds.",
        impact: [
          "Implemented adaptive placement tests, interactive quizzes, and unique-code certificate verification.",
          "Built a comprehensive admin dashboard with course management and manual payment verification workflows.",
          "Engineered scalable backend storage with MongoDB Atlas, Cloudinary media handling, and YouTube lesson embeds.",
        ],
      },
      techStack: [
        "React.js",
        "Node.js",
        "MongoDB",
        "Cloudinary",
        "Tailwind CSS",
        "REST APIs",
      ],
      githubIsPrivate: true,
      githubDisabledLabel: "Private Repo",
      liveUrl: "",
      liveUrlIsPlaceholder: true,
      accentColor: "#f59e0b",
      accentGlow: "rgba(245, 158, 11, 0.35)",
      mockupType: "amber-lab",
    },
    {
      id: "kickpulse-3d",
      title: "KickPulse 3D — Football Tactical & Match Analytics",
      subtitle:
        "Interactive 3D Football Analytics, Tactical Heatmaps & 360° Goal Replays",
      status: "coming-soon",
      year: "2026",
      role: "Creative 3D & Front-End Engineer",
      hook: "An upcoming interactive 3D football analytics web platform bringing match data and tactical analysis to life. Designed to visualize 360-degree goal replays, player touch heatmaps, passing networks, and deep match statistics inside a real-time WebGL pitch environment.",
      caseStudy: {
        problem:
          "Standard 2D football stat tables make it hard to visualize spatial positioning, off-the-ball movement, and tactical formations during key match moments.",
        solution:
          "Engineering an interactive 3D pitch canvas powered by React Three Fiber and Three.js, paired with smooth camera transitions and structured match telemetry data.",
        impact: [
          "Interactive 3D stadium & pitch camera controls with 360° goal replay angles.",
          "Dynamic player touch heatmaps, passing lanes, and tactical formation overlays.",
          "Built with a modern Next.js and WebGL architecture for smooth 60fps performance.",
        ],
      },
      techStack: [
        "Next.js",
        "React Three Fiber",
        "Three.js",
        "Tailwind CSS",
        "TypeScript",
      ],
      githubIsPrivate: true,
      githubDisabledLabel: "Repo Soon",
      liveUrl: "",
      liveUrlIsPlaceholder: true,
      accentColor: "#8b5cf6",
      accentGlow: "rgba(139, 92, 246, 0.35)",
      mockupType: "violet-platform",
    },
  ] as ProjectItem[],

  timeline: [
    {
      id: "depi-intern",
      type: "work",
      title: "Software Engineer (Intern)",
      organization: "Digital Egypt Pioneers Initiative (DEPI)",
      period: "June 2025 – December 2025",
      location: "Alexandria, Egypt",
      badge: "Internship",
      highlights: [
        "Built responsive web applications using React.js and modern JavaScript (ES6+).",
        "Developed reusable component libraries and improved front-end UI rendering performance.",
        "Integrated REST APIs and managed dynamic, asynchronous data rendering.",
        "Collaborated in agile, team-based workflows using Git and GitHub.",
      ],
      tech: ["React.js", "JavaScript (ES6+)", "REST APIs", "Git & GitHub"],
    },
    {
      id: "codex-volunteer",
      type: "volunteer",
      title: "Software Engineer (Volunteer)",
      organization: "SIM CodeX Tech Team, Alexandria University",
      period: "March 2025 – Present",
      location: "Alexandria, Egypt",
      badge: "Community & Tech",
      highlights: [
        "Contributed to technical initiatives, workshops, and student-led software engineering projects.",
        "Collaborated closely with multidisciplinary student developers in a team-driven environment.",
      ],
      tech: ["React.js", "Web Engineering", "Team Collaboration", "Git"],
    },
    {
      id: "alex-uni-bsc",
      type: "education",
      title: "B.Sc. in SIM (Systems, Industry, and Multimedia)",
      organization: "Alexandria University",
      period: "September 2023 – June 2027",
      location: "Alexandria, Egypt",
      badge: "GPA: 3.47 / 4.0",
      highlights: [
        "Final-year Computer Science & Multimedia systems track blending software engineering with interactive media.",
        "Maintaining a 3.47 / 4.0 GPA while building full-stack and 3D interactive web projects.",
      ],
      tech: ["Software Systems", "Multimedia", "Algorithms", "Web Technologies"],
    },
  ] as ExperienceItem[],
};
