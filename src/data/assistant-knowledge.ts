export interface AssistantProject {
  name: string;
  aliases?: string[];
  description: string;
  technologies?: string[];
  features: string[];
  repositoryUrl?: string;
  backendRepositoryUrl?: string;
  liveUrl?: string;
}

export interface AssistantKnowledge {
  personal: {
    name: string;
    assistantIdentity: string;
    position: string;
    university: string;
    universityShortName: string;
    location: string;
    alsoKnownAs: string[];
    internshipAvailability: string;
    professionalExperience: string[];
  };
  technicalSkills: {
    programming: string[];
    frontend: string[];
    backend: string[];
    database: string[];
    authentication: string[];
    tools: string[];
  };
  projects: AssistantProject[];
  contact: {
    email: string;
    github: string;
    linkedin: string;
    contactPage: string;
  };
  unavailableInformation: string;
}

/**
 * Public, source-backed facts for the portfolio assistant.
 * Keep private contact details, credentials, and unverified claims out of this file.
 */
export const assistantKnowledge: AssistantKnowledge = {
  personal: {
    name: "Md Sihab Sharar",
    assistantIdentity: "Shihab",
    position: "Junior Full-Stack Developer",
    university: "Dhaka International University",
    universityShortName: "DIU",
    location: "Dhaka, Bangladesh",
    alsoKnownAs: ["Md Shihab Sharar", "Sihab Sharar", "Shihab"],
    internshipAvailability:
      "Not specified in verified knowledge; contact Shihab to discuss internship availability.",
    professionalExperience: [],
  },
  technicalSkills: {
    programming: ["JavaScript", "TypeScript", "C", "C++", "Java", "SQL"],
    frontend: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Shadcn UI",
      "DaisyUI",
    ],
    backend: [
      "Node.js",
      "Express.js",
      "Spring Boot (Foundational)",
      "REST APIs",
    ],
    database: ["MongoDB", "Mongoose", "MySQL"],
    authentication: ["Better Auth", "JWT", "OAuth 2.0"],
    tools: [
      "Git",
      "GitHub",
      "VS Code",
      "IntelliJ IDEA",
      "Postman",
      "Swagger",
      "Vercel",
    ],
  },
  projects: [
    {
      name: "StudioSpace",
      description:
        "A creative studio discovery and hourly booking marketplace for creators seeking professional studios and creative spaces.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Better Auth",
        "Express.js",
        "MongoDB",
        "JWT",
      ],
      features: [
        "Search and filtering",
        "Studio listings",
        "Hourly studio booking",
        "Booking overlap prevention",
        "Better Auth and JWT-based authentication",
        "Owner dashboards and booking management",
      ],
      repositoryUrl: "https://github.com/Md-sihab11/studioSpace",
      backendRepositoryUrl:
        "https://github.com/Md-sihab11/studioSpace-Backend",
      liveUrl: "https://studiospace-vert.vercel.app",
    },
    {
      name: "Stylevique",
      description:
        "A men's salon and barbershop booking platform.",
      features: [
        "Customer and admin experiences",
        "Email/password authentication",
        "Google authentication",
        "Stripe Checkout integration",
      ],
    },
    {
      name: "Bazar Dor",
      aliases: ["BazarDor", "Bazar Dor বাজার দর"],
      description:
        "A Bangladesh market commodity price tracking project for monitoring daily essential-commodity prices, fluctuations, and local-market comparisons.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "DaisyUI",
        "Better Auth",
        "MongoDB Atlas",
      ],
      features: [
        "Daily commodity price monitoring",
        "Price fluctuation indicators",
        "Bengali calendar",
        "Previous-day, minimum, maximum, and average price comparisons",
        "Local-market price comparisons",
        "Category filtering and price sorting",
        "Email/password, Google, and GitHub authentication",
        "Profile management",
      ],
      repositoryUrl: "https://github.com/Md-sihab11/bazar-dor",
      liveUrl: "https://bazar-dor-orpin-nine.vercel.app/",
    },
    {
      name: "FitLog",
      aliases: ["FitLog - Workout Library"],
      description:
        "A responsive workout library and personalized fitness planner.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Context API",
      ],
      features: [
        "Workout discovery",
        "Detailed workout instructions",
        "Saved workouts",
        "Personalized workout plan",
        "Responsive design",
      ],
      repositoryUrl: "https://github.com/Md-sihab11/fitlog-workout-library",
      liveUrl: "https://fitlog-workout-library-pink.vercel.app/",
    },
    {
      name: "DevStack",
      aliases: ["Dev Stack Builder", "DevStack Builder"],
      description:
        "A responsive developer-focused web application for discovering technologies and assembling a personalized technology stack.",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "DaisyUI",
        "Vite",
        "React Toastify",
      ],
      features: [
        "Explore technologies by category, difficulty, rating, icon, and description",
        "Build a personal stack",
        "Prevent duplicate selections",
        "Remove individual or all selected technologies",
        "Responsive design and toast feedback",
      ],
      repositoryUrl: "https://github.com/Md-sihab11/dev-stack-builder",
      liveUrl: "https://devstackb.netlify.app/",
    },
    {
      name: "Wanderlust",
      description:
        "A responsive travel and destination listing platform with booking and account features.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Better Auth",
        "MongoDB",
      ],
      features: [
        "Destination discovery and detailed listings",
        "Add, edit, and manage destinations",
        "Booking management",
        "Email/password and Google authentication",
        "Password recovery",
        "Responsive accessible UI",
      ],
      repositoryUrl: "https://github.com/Md-sihab11/wanderlast",
    },
  ],
  contact: {
    email: "mdsihabsharar22@gmail.com",
    github: "https://github.com/Md-sihab11",
    linkedin: "https://www.linkedin.com/in/mdsihab-sharar/",
    contactPage: "/contact",
  },
  unavailableInformation:
    "If a requested fact is not explicitly present here, say that it is not available in verified information; do not guess.",
};

export const assistantWelcomeMessage =
  "Hey there! 👋 I'm Shihab, your AI portfolio assistant. Ask me about my projects, technical skills, development journey, or anything related to web development.";
