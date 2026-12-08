
export interface MilestoneMetric {
  label: string;
  value: string;
}

export interface Milestone {
  id: string;
  phase: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  skills: string[];
  metrics?: MilestoneMetric[];
  projectSlugs?: string[];
  status: "active" | "completed" | "upcoming";
}

export const milestonesData: Milestone[] = [
  {
    id: "programming-foundations",
    phase: "Starting Point",
    period: "january 2025 – Present",
    title: "Programming Foundations & Problem Solving",
    subtitle: "C, C++, OOP, Data Structures & Algorithmic Thinking",
    description:
      "Started my programming journey by building strong fundamentals in C and C++. Focused on programming logic, object-oriented programming, data structures, algorithms, and developing a structured problem-solving mindset.",
    highlights: [
      "Started learning programming with C and C++, developing a foundation in programming logic, control flow, functions, pointers, and memory concepts.",
      "Practiced object-oriented programming concepts, including classes, objects, inheritance, encapsulation, and abstraction.",
      "Studied data structures and algorithms, including arrays, strings, linked lists, stacks, queues, maps, and sets.",
      "Practiced problem-solving techniques such as Two Pointers, Sliding Window, Binary Search, and basic graph algorithms.",
    ],
    skills: [
      "C",
      "C++",
      "Object-Oriented Programming",
      "Data Structures",
      "Algorithms",
      "STL",
      "Problem Solving",
      "Time & Space Complexity",
    ],
    metrics: [
      { label: "Core Languages", value: "C / C++" },
      { label: "Foundation", value: "DSA & OOP" },
    ],
    status: "completed",
  },
  {
    id: "backend-development",
    phase: "Backend Learning",
    period: "September 2025 – Present",
    title: "Backend Development & API Engineering",
    subtitle: "Node.js, Express.js, REST APIs & Java Backend Fundamentals",
    description:
      "Expanded programming knowledge into backend development, learning how applications handle server-side logic, authentication, API communication, and database operations. Also explored Java and Spring Boot fundamentals alongside the primary JavaScript backend stack.",
    highlights: [
      "Developed RESTful APIs using Node.js and Express.js with structured routing, middleware, validation, and error handling.",
      "Worked with MongoDB Atlas and MySQL for database integration, data modeling, and CRUD operations.",
      "Implemented authentication workflows using Better Auth, JWT, HttpOnly cookies, JWKS verification, and Google OAuth.",
      "Explored Java, Spring Boot, Spring Data JPA, Hibernate, and layered backend architecture.",
      "Integrated backend services with frontend applications and third-party services.",
    ],
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB Atlas",
      "MySQL",
      "Java",
      "Spring Boot",
      "Better Auth",
      "JWT",
      "OAuth 2.0",
    ],
    metrics: [
      { label: "Primary Backend", value: "Node.js / Express" },
      { label: "Databases", value: "MongoDB / MySQL" },
    ],
    status: "active",
  },
  {
    id: "fullstack-development",
    phase: "Current Focus",
    period: "june 2026 – Present",
    title: "Full-Stack Development with MERN & Next.js",
    subtitle: "Production-Style Applications, Modern UI & Secure Web Architecture",
    description:
      "Currently focused on building complete web applications using React, Next.js, TypeScript, Node.js, Express.js, and MongoDB. Combining frontend engineering with backend integration to create responsive, secure, and practical software solutions.",
    highlights: [
      "Built 'StudioSpace' — a studio discovery and hourly booking platform featuring search, filtering, secure authentication, and booking conflict prevention with HTTP 409 handling.",
      "Developed 'Stylevique' — a premium men's salon booking platform with customer and admin workflows, Google OAuth, Stripe Checkout, and image management.",
      "Developing 'ReadSprint' — a reading speed and progress-tracking application featuring personalized passages, reading sessions, WPM statistics, and learning analytics.",
      "Worked on additional projects including 'Bazar Dor', 'Wanderlust', 'FitLog', and 'DevStack', gaining practical experience in frontend development and application workflows.",
    ],
    skills: [
      "JavaScript",
      "TypeScript",
      "React 19",
      "Next.js 16",
      "Tailwind CSS",
      "Shadcn UI",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Better Auth",
      "JWT",
      "OAuth 2.0",
      "Stripe",
      "Git & GitHub",
    ],
    metrics: [
      { label: "Projects", value: "4+" },
      { label: "Core Stack", value: "MERN / Next.js" },
      { label: "Current Focus", value: "Full-Stack Engineering" },
    ],
    projectSlugs: [
      "bazar-dor",
      "wanderlust",
      "fitlog-workout-library",
    ],
    status: "active",
  },
];
