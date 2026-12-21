export const learningCategories = [
  "Quality Assurance",
  "Test Automation",
  "API Testing",
  "Performance Testing",
  "Web Development",
  "Digital Marketing & Local SEO",
] as const;

export const learningStatuses = ["In Progress", "Completed", "Planned"] as const;

export type LearningCategory = (typeof learningCategories)[number];
export type LearningStatus = (typeof learningStatuses)[number];

export type LearningEntry = {
  id: string;
  topic: string;
  category: LearningCategory;
  objective: string;
  description: string;
  keyConcepts: string[];
  practicalExercises: string[];
  resources: string[];
  implementationNotes: string;
  relatedProjectSlug?: string;
  status: LearningStatus;
  startDate: string;
  completionDate?: string;
};

export const starterLearningEntries: LearningEntry[] = [
  {
    id: "starter-playwright",
    topic: "Playwright Automation",
    category: "Test Automation",
    objective: "Improve UI automation skills.",
    description:
      "A practical learning topic for building reliable browser automation and organized tests.",
    keyConcepts: ["Locators", "Assertions", "Fixtures", "Test organization"],
    practicalExercises: ["Automated browser testing"],
    resources: ["Playwright documentation"],
    implementationNotes: "Starter entry — editable learning notes can be added here.",
    relatedProjectSlug: "playwright-automation-suite",
    status: "In Progress",
    startDate: "",
  },
  {
    id: "starter-api",
    topic: "API Testing",
    category: "API Testing",
    objective: "Understand API testing workflows.",
    description:
      "A practical topic for request construction, response validation, and automated API checks.",
    keyConcepts: [
      "HTTP methods",
      "Headers",
      "Authentication",
      "Path parameters",
      "Environment variables",
      "Assertions",
    ],
    practicalExercises: ["Postman collections", "Automated API checks"],
    resources: ["API testing documentation"],
    implementationNotes: "Starter entry — editable learning notes can be added here.",
    relatedProjectSlug: "api-testing-experiments",
    status: "In Progress",
    startDate: "",
  },
  {
    id: "starter-k6",
    topic: "Performance Testing",
    category: "Performance Testing",
    objective: "Understand application performance under load.",
    description:
      "A practical learning topic for exploring virtual users, ramp-up, thresholds, and response times.",
    keyConcepts: ["Virtual users", "Ramp-up", "Thresholds", "Response times"],
    practicalExercises: ["k6 scripts", "Performance experiments"],
    resources: ["k6 documentation"],
    implementationNotes: "Starter entry — editable learning notes can be added here.",
    relatedProjectSlug: "performance-testing-k6",
    status: "In Progress",
    startDate: "",
  },
];
