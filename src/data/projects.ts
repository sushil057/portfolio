export type ProjectCategory =
  | "QA & Automation"
  | "API & Performance Testing"
  | "Web Development"
  | "Digital Solutions"
  | "Experiments";

export type ProjectRecord = {
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  projectType: string;
  featured: boolean;
  overview: string;
  objective?: string;
  role?: string;
  approach?: string[];
  tools?: string[];
  challenges?: string[];
  results?: string[];
  learnings?: string[];
  visualEvidence?: string[];
  githubUrl?: string;
  liveUrl?: string;
  relatedProjectSlugs?: string[];
};

export const projectCategories: Array<"All Projects" | ProjectCategory> = [
  "All Projects",
  "QA & Automation",
  "API & Performance Testing",
  "Web Development",
  "Digital Solutions",
  "Experiments",
];

export const projects: ProjectRecord[] = [
  {
    slug: "playwright-automation-suite",
    title: "Playwright Automation Suite",
    description:
      "A collection of automated UI testing scripts built using Playwright and TypeScript.",
    category: "QA & Automation",
    tags: ["Playwright", "TypeScript"],
    projectType: "Personal / Learning",
    featured: true,
    overview:
      "A practical automation project for exploring browser automation, UI interactions, assertions, test organization, and HTML reporting.",
    objective:
      "Build reusable automated UI testing scripts and strengthen practical Playwright skills.",
    role: "Designed and implemented the test scenarios, organization, interactions, and assertions.",
    approach: [
      "Test scenarios and assertions",
      "Page interactions",
      "Test organization",
      "Browser automation",
      "HTML reporting",
    ],
    tools: ["Playwright", "TypeScript"],
    challenges: ["Detailed challenge notes are pending."],
    learnings: ["Implementation and learning notes are pending."],
    visualEvidence: ["Screenshot or HTML report evidence pending."],
  },
  {
    slug: "hotel-day-break",
    title: "Hotel Day Break",
    description:
      "A digital presence project for a hospitality business in Pokhara, Nepal.",
    category: "Digital Solutions",
    tags: ["Website", "Google Business Profile", "Social Media"],
    projectType: "Client",
    featured: true,
    overview:
      "A digital presence project covering a hospitality website, hotel information, amenities, vehicle rental information, Google Business Profile management, social media presence, and digital communication setup.",
    objective:
      "Create a clear digital presence for a hospitality business in Pokhara, Nepal.",
    role:
      "Website design and development, digital presence coordination, and communication setup.",
    approach: [
      "Website design and development",
      "Hotel information and amenities",
      "Vehicle rental information section",
      "Google Business Profile management",
      "Social media presence",
      "Digital communication setup",
    ],
    tools: ["Website Development", "Google Business Profile", "Social Media"],
    challenges: ["Verified challenge details are pending."],
    results: [
      "Verified outcomes are pending. No traffic, ranking, booking, or growth claims are included.",
    ],
    learnings: ["Verified lessons learned are pending."],
    visualEvidence: ["Website screenshots and project evidence pending."],
  },
  {
    slug: "cv-builder",
    title: "CV Builder Web Application",
    description:
      "A web-based CV creation application hosted using Vercel.",
    category: "Web Development",
    tags: ["React", "Vite", "Vercel"],
    projectType: "Personal Web Application",
    featured: true,
    overview:
      "A web-based CV creation application designed to support a practical, self-contained CV-building workflow.",
    objective: "Create a usable web application for building a CV.",
    role: "Designed and developed the application.",
    approach: ["Application overview", "Main functionality", "Technology stack"],
    tools: ["React", "Vite", "Vercel"],
    challenges: ["Detailed challenge notes are pending."],
    learnings: ["Implementation and learning notes are pending."],
    visualEvidence: ["Application screenshots pending."],
  },
  {
    slug: "api-testing-experiments",
    title: "API Testing Experiments",
    description:
      "A learning project exploring API request and response validation with Postman, Axios, and Supertest.",
    category: "API & Performance Testing",
    tags: ["Postman", "Axios", "Supertest"],
    projectType: "Learning",
    featured: false,
    overview:
      "A collection of API testing experiments focused on request and response validation.",
    objective:
      "Practice positive and negative API scenarios, status code validation, and response assertions.",
    role: "Created and executed API testing experiments.",
    approach: [
      "Postman collections",
      "Axios request checks",
      "Supertest assertions",
      "Positive and negative test scenarios",
      "Status code validation",
    ],
    tools: ["Postman", "Axios", "Supertest"],
    challenges: ["Detailed experiment notes are pending."],
    learnings: ["API testing observations are pending."],
    visualEvidence: ["Request and response evidence pending."],
  },
  {
    slug: "performance-testing-k6",
    title: "Performance Testing with k6",
    description:
      "A learning project exploring load testing, virtual users, thresholds, and response time analysis.",
    category: "API & Performance Testing",
    tags: ["k6", "Load Testing"],
    projectType: "Learning",
    featured: true,
    overview:
      "A practical performance testing experiment using k6 to explore load scenarios and application behavior under stress.",
    objective:
      "Understand virtual users, ramp-up scenarios, response time analysis, and thresholds.",
    role: "Created and ran performance testing experiments.",
    approach: [
      "Load testing",
      "Virtual users",
      "Ramp-up scenarios",
      "Response time analysis",
      "Performance thresholds",
    ],
    tools: ["k6"],
    challenges: ["Detailed performance observations are pending."],
    learnings: ["Performance experiment notes are pending."],
    visualEvidence: ["k6 result evidence pending."],
  },
  {
    slug: "additional-web-digital-projects",
    title: "Additional Web & Digital Projects",
    description:
      "A place for additional websites and local business projects as verified details become available.",
    category: "Digital Solutions",
    tags: ["Websites", "Local Business"],
    projectType: "Placeholder",
    featured: false,
    overview:
      "This project entry reserves space for additional websites and local business work.",
    objective: "Add verified project details when they are supplied.",
    role: "Project details pending.",
    approach: ["Project information pending."],
    tools: ["Tools pending."],
    challenges: ["Project challenge details pending."],
    learnings: ["Project lessons pending."],
    visualEvidence: ["Project screenshots pending."],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
