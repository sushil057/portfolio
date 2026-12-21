export const noteCategories = [
  "QA & Testing",
  "Automation",
  "API Testing",
  "Performance Testing",
  "Web Development",
  "Digital Presence",
] as const;

export type NoteCategory = (typeof noteCategories)[number];
export type ArticleStatus = "Published" | "Draft";

export type ArticleSection = {
  heading?: string;
  paragraphs: string[];
};

export type Article = {
  slug: string;
  title: string;
  summary: string;
  category: NoteCategory;
  status: ArticleStatus;
  publicationDate?: string;
  readingTime: string;
  coverImage?: string;
  content: ArticleSection[];
  relatedArticleSlugs?: string[];
  relatedProjectSlugs?: string[];
};

export const articles: Article[] = [
  {
    slug: "what-i-learned-writing-playwright-tests",
    title: "What I Learned While Writing Playwright Tests",
    summary:
      "Notes about locators, assertions, test organization, and browser automation.",
    category: "Automation",
    status: "Draft",
    readingTime: "5 min read",
    content: [
      {
        heading: "Draft note",
        paragraphs: [
          "This article is a draft. Verified publication content and a publication date have not yet been supplied.",
        ],
      },
    ],
    relatedProjectSlugs: ["playwright-automation-suite"],
  },
  {
    slug: "api-testing-beyond-status-codes",
    title: "Understanding API Testing Beyond Status Codes",
    summary:
      "A draft exploration of request construction, response validation, and assertions.",
    category: "API Testing",
    status: "Draft",
    readingTime: "5 min read",
    content: [
      {
        heading: "Draft note",
        paragraphs: [
          "This article is a draft. Verified publication content and a publication date have not yet been supplied.",
        ],
      },
    ],
    relatedProjectSlugs: ["api-testing-experiments"],
  },
  {
    slug: "my-first-experience-k6",
    title: "My First Experience with k6",
    summary:
      "Draft notes about virtual users, ramp-up scenarios, thresholds, and response times.",
    category: "Performance Testing",
    status: "Draft",
    readingTime: "5 min read",
    content: [
      {
        heading: "Draft note",
        paragraphs: [
          "This article is a draft. Verified publication content and a publication date have not yet been supplied.",
        ],
      },
    ],
    relatedProjectSlugs: ["performance-testing-k6"],
  },
  {
    slug: "mobile-application-testing-challenges",
    title: "Common Challenges in Mobile Application Testing",
    summary:
      "Draft notes about device coverage, regression, exploratory testing, and bug reporting.",
    category: "QA & Testing",
    status: "Draft",
    readingTime: "5 min read",
    content: [
      {
        heading: "Draft note",
        paragraphs: [
          "This article is a draft. Verified publication content and a publication date have not yet been supplied.",
        ],
      },
    ],
  },
  {
    slug: "lessons-hotel-website",
    title: "Lessons Learned While Building a Hotel Website",
    summary:
      "Draft notes about website structure, hotel information, and digital presence.",
    category: "Web Development",
    status: "Draft",
    readingTime: "5 min read",
    content: [
      {
        heading: "Draft note",
        paragraphs: [
          "This article is a draft. Verified publication content and a publication date have not yet been supplied.",
        ],
      },
    ],
    relatedProjectSlugs: ["hotel-day-break"],
  },
  {
    slug: "google-business-profile-optimization",
    title: "Understanding Google Business Profile Optimization",
    summary:
      "Draft notes about local business information and digital presence fundamentals.",
    category: "Digital Presence",
    status: "Draft",
    readingTime: "5 min read",
    content: [
      {
        heading: "Draft note",
        paragraphs: [
          "This article is a draft. Verified publication content and a publication date have not yet been supplied.",
        ],
      },
    ],
    relatedProjectSlugs: ["hotel-day-break"],
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}
