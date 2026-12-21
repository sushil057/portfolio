export type SkillStatus =
  | "Practical Experience"
  | "Comfortable Working With"
  | "Currently Learning"
  | "Interested in Exploring";

export type Skill = {
  name: string;
  status: SkillStatus;
  projectSlugs?: string[];
};

export type SkillCategory = {
  name: string;
  skills: Skill[];
};

export const skillStatuses: SkillStatus[] = [
  "Practical Experience",
  "Comfortable Working With",
  "Currently Learning",
  "Interested in Exploring",
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Quality Assurance",
    skills: [
      { name: "Manual Testing", status: "Practical Experience" },
      { name: "Functional Testing", status: "Practical Experience" },
      { name: "Regression Testing", status: "Practical Experience" },
      { name: "Exploratory Testing", status: "Practical Experience" },
      { name: "Mobile Application Testing", status: "Practical Experience" },
      { name: "Test Case Design", status: "Practical Experience" },
      { name: "Bug Reporting", status: "Practical Experience" },
      { name: "UAT", status: "Practical Experience" },
    ],
  },
  {
    name: "Automation Testing",
    skills: [
      {
        name: "Playwright",
        status: "Practical Experience",
        projectSlugs: ["playwright-automation-suite"],
      },
      { name: "TypeScript", status: "Practical Experience" },
      { name: "JavaScript", status: "Practical Experience" },
      { name: "UI Automation", status: "Practical Experience" },
      { name: "Test Assertions", status: "Practical Experience" },
      { name: "Test Reporting", status: "Practical Experience" },
    ],
  },
  {
    name: "API Testing",
    skills: [
      {
        name: "Postman",
        status: "Practical Experience",
        projectSlugs: ["api-testing-experiments"],
      },
      {
        name: "Axios",
        status: "Practical Experience",
        projectSlugs: ["api-testing-experiments"],
      },
      {
        name: "Supertest",
        status: "Practical Experience",
        projectSlugs: ["api-testing-experiments"],
      },
      { name: "REST API Fundamentals", status: "Practical Experience" },
      { name: "Request and Response Validation", status: "Practical Experience" },
    ],
  },
  {
    name: "Performance Testing",
    skills: [
      {
        name: "k6",
        status: "Currently Learning",
        projectSlugs: ["performance-testing-k6"],
      },
      { name: "Load Testing Fundamentals", status: "Currently Learning" },
      { name: "Virtual Users", status: "Currently Learning" },
      { name: "Performance Metrics", status: "Currently Learning" },
    ],
  },
  {
    name: "Product Analysis",
    skills: [
      { name: "Google Play Console", status: "Practical Experience" },
      { name: "A/B Testing", status: "Practical Experience" },
      { name: "User Feedback Analysis", status: "Practical Experience" },
      { name: "App Listing Management", status: "Practical Experience" },
      { name: "Product Operations", status: "Practical Experience" },
    ],
  },
  {
    name: "Web Development",
    skills: [
      { name: "HTML", status: "Comfortable Working With" },
      { name: "CSS", status: "Comfortable Working With" },
      { name: "JavaScript", status: "Practical Experience" },
      {
        name: "React",
        status: "Practical Experience",
        projectSlugs: ["cv-builder"],
      },
      {
        name: "Vite",
        status: "Practical Experience",
        projectSlugs: ["cv-builder"],
      },
      { name: "Tailwind CSS", status: "Comfortable Working With" },
    ],
  },
  {
    name: "Digital Presence",
    skills: [
      {
        name: "Google Business Profile",
        status: "Practical Experience",
        projectSlugs: ["hotel-day-break"],
      },
      { name: "Local SEO Fundamentals", status: "Interested in Exploring" },
      { name: "Google Search Console", status: "Currently Learning" },
      { name: "GA4 Fundamentals", status: "Currently Learning" },
      { name: "Social Media Management", status: "Comfortable Working With" },
      {
        name: "Website Development",
        status: "Practical Experience",
        projectSlugs: ["hotel-day-break", "cv-builder"],
      },
    ],
  },
  {
    name: "Tools & Workflow",
    skills: [
      { name: "Git", status: "Practical Experience" },
      { name: "GitHub", status: "Practical Experience" },
      { name: "VS Code", status: "Practical Experience" },
      {
        name: "Vercel",
        status: "Practical Experience",
        projectSlugs: ["cv-builder"],
      },
      { name: "Canva", status: "Comfortable Working With" },
    ],
  },
];
