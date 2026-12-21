# PHASE 1 — Project Foundation & Design System

Build the foundation of a premium personal portfolio website for **Shushil Tiwari**.

## Project objective

Create a modern, responsive, multi-page personal portfolio that combines:

- Software Quality Assurance
- Product Analysis & Operations
- Web Development
- Digital Presence Management
- Personal Learning & Technical Experiments

This is a personal brand website, not a generic developer portfolio.

## Technology stack

- React + Vite
- TypeScript
- Tailwind CSS
- React Router for navigation
- Lucide React for icons
- Reusable, modular components
- Local JSON/TypeScript data files for content management

Use the existing project structure if one already exists. Do not unnecessarily replace working dependencies or configurations.

## Design direction

Use a combination of minimalist editorial design and Swiss grid layouts.

Visual identity:

- Primary background: warm off-white / very light neutral.
- Primary text: charcoal / near-black.
- Accent: muted forest green or sophisticated teal.
- Secondary backgrounds: subtle warm gray.
- Borders: thin, understated.
- Typography: modern sans-serif with distinctive heading hierarchy.
- Use generous whitespace and carefully aligned grids.

Design should feel sophisticated, professional, technical, and personal.

Avoid:

- Generic SaaS dashboard aesthetics.
- Excessive gradients.
- Excessive glassmorphism.
- Unnecessary animations.
- Oversized decorative elements.
- Excessive rounded cards.
- Fake statistics and fake testimonials.

## Architecture

Establish the following routes:

- `/` — Home
- `/about` — About Me
- `/experience` — Professional Experience
- `/projects` — Projects
- `/projects/:slug` — Individual Project Details
- `/skills` — Skills & Technologies
- `/learning` — Learning Lab
- `/notes` — Notes & Insights
- `/contact` — Contact

Create a reusable layout containing:

- Responsive navigation bar.
- Consistent footer.
- Main content container.
- Page heading component.
- Reusable buttons and links.
- Project cards.
- Skill badges.
- Section headings.
- Breadcrumbs for detailed project pages.

Create a centralized content structure so text, project information, skills, and learning entries can be updated without editing every page individually.

## Development standards

- Fully responsive: mobile, tablet, desktop.
- Accessible semantic HTML.
- Keyboard-friendly navigation.
- Consistent spacing and typography.
- Reusable components.
- Clean TypeScript.
- Proper route handling.
- No broken placeholder links.
- No unnecessary backend or database.

For now, establish the architecture, shared components, design tokens, routing, navigation, and footer. Create simple placeholder page shells for the remaining routes.

Do not build all the page content in this phase.

At the end, verify that the project runs successfully and that all routes load correctly.

# PHASE 2 — Homepage & Navigation

Now build the complete homepage using the existing architecture and design system.

The homepage should establish a strong professional identity within the first few seconds.

## Hero section

Name: Shushil Tiwari

Professional positioning:
**QA Engineer | Product Analyst | Digital Builder**

Suggested headline:

"Building better digital experiences through quality, technology, and curiosity."

Introduction:

"I'm a technology professional with experience in software quality assurance, product operations, and digital solutions. I enjoy understanding how things work, identifying problems, improving products, and turning ideas into practical solutions."

Include:

- Explore My Work button.
- Download My CV button.
- LinkedIn link.
- GitHub link.
- Professional email contact.

Use a sophisticated two-column layout on desktop and a clean stacked layout on mobile. Keep the hero focused and avoid excessive decorative graphics.

## Homepage sections

### 1. Professional introduction

Briefly introduce the three areas:

- Quality Assurance
- Product Analysis
- Digital Solutions

Each should link to its relevant page.

### 2. Featured projects

Show 3–4 featured projects using reusable project cards.

Initial project entries:

- Playwright Automation Suite.
- Hotel Day Break Website & Digital Presence.
- CV Builder Web Application.
- Performance Testing with k6.

Each card should include a thumbnail, title, short description, category, technology tags, and a project details link.

Use actual project screenshots when available. Until then, use relevant visual placeholders that can easily be replaced.

### 3. Technical capabilities

Display a concise selection:

- Playwright
- TypeScript
- JavaScript
- Postman
- Axios
- Supertest
- React
- Git
- k6

### 4. Currently learning

Create a compact section displaying:

- Advanced Playwright automation.
- API testing.
- Performance testing with k6.
- Mobile application testing.

### 5. Experience snapshot

Provide a short professional timeline showing the transition from product analysis into quality assurance and automation testing.

### 6. Contact CTA

Headline: "Have something interesting to build or improve?"

Include a link to the Contact page.

## Additional requirements

- Add subtle entrance animations and hover interactions.
- Maintain fast loading.
- Use consistent image proportions.
- Add appropriate spacing between sections.
- Ensure mobile navigation works properly.

Do not add fabricated achievements, years of experience, project results, or statistics.

# PHASE 3 — About Me & Professional Experience

Build the About and Experience pages.

## ABOUT PAGE

Create an authentic professional introduction.

Suggested opening:

"I'm a technology enthusiast working at the intersection of software quality, product understanding, and digital solutions. My professional journey has allowed me to work with mobile applications, analyze product performance, test software, and independently build digital experiences for businesses."

### Professional journey

Present a visual timeline with these stages:

**Product Analysis & Operations**

- Google Play Console management.
- App listing and store description updates.
- User review management and analysis.
- A/B testing.
- User feedback analysis.
- Coordination with development teams.

**Quality Assurance**

- Manual mobile application testing.
- Functional testing.
- Regression testing.
- Exploratory testing.
- Test case preparation and execution.
- Bug identification and reporting.
- UAT coordination.
- Test device management.

**Automation & Technical Growth**

- Playwright automation.
- TypeScript and JavaScript.
- UI automation.
- API testing fundamentals.
- Postman, Axios, and Supertest.
- Performance testing exploration using k6.

**Independent Digital Projects**

- Website development.
- Google Business Profile management.
- Local digital presence.
- Social media setup and management.
- Digital communication automation.

### Additional sections

- Education and qualifications.
- Certifications.
- Professional interests.
- Personal interests and technology exploration.
- Downloadable resume.

Only display verified education and completed certifications. Use clearly marked placeholders for information that has not yet been supplied.

## EXPERIENCE PAGE

Create a polished professional experience timeline.

Company: Yarsa Labs.

Present the user's product analysis and QA responsibilities as a coherent career progression.

Include two responsibility groups:

**Product Analyst**

- Google Play Console operations.
- App listing management.
- A/B testing and product updates.
- User review management.
- Feedback analysis.
- Developer communication.

**Quality Assurance**

- Manual mobile application testing.
- Functional and regression testing.
- Test scenario preparation.
- Bug reporting and verification.
- Playwright automation using TypeScript.
- API testing fundamentals.
- UAT coordination.
- Test device management.

Do not invent employment dates, promotions, team sizes, or performance metrics. Use editable date placeholders where necessary.

Include a separate section for independent client work, clearly distinguishing it from employment.

# PHASE 4 — Projects & Case Studies

Build the Projects overview page and dynamic project detail pages.

This is one of the most important parts of the website.

## Project categories

Provide category filters:

- All Projects
- QA & Automation
- API & Performance Testing
- Web Development
- Digital Solutions
- Experiments

Use responsive project cards with:

- Project image.
- Title.
- Category.
- Description.
- Technology tags.
- Project type (Professional, Client, Personal, or Learning).
- View Details link.
- GitHub link where applicable.
- Live Demo link where applicable.

## Initial projects

### 1. Playwright Automation Suite

Type: Personal / Learning Project.

Description:
A collection of automated UI testing scripts built using Playwright and TypeScript.

Include:

- Test scenarios.
- Assertions.
- Page interactions.
- Test organization.
- Browser automation.
- HTML reporting.
- GitHub repository link placeholder.

### 2. Hotel Day Break

Type: Client Project.

Description:
A digital presence project for a hospitality business in Pokhara, Nepal.

Include:

- Website design and development.
- Hotel information and amenities.
- Vehicle rental information section.
- Google Business Profile management.
- Social media presence.
- Digital communication setup.

Present the project as a case study:

- Business background.
- Initial challenges.
- Objectives.
- Work completed.
- Tools used.
- Screenshots.
- Verified outcomes.
- Lessons learned.

Never invent rankings, traffic growth, bookings, or business results.

### 3. CV Builder

Type: Personal Web Application.

Description:
A web-based CV creation application hosted using Vercel.

Include:

- Application overview.
- Main functionality.
- Technology stack.
- Screenshots.
- Live application link placeholder.
- GitHub repository placeholder.

### 4. API Testing Experiments

Type: Learning Project.

Include:

- Postman.
- Axios.
- Supertest.
- Request and response validation.
- Positive and negative test scenarios.
- Status code validation.
- API assertions.

### 5. Performance Testing with k6

Type: Learning Project.

Include:

- Load testing.
- Virtual users.
- Ramp-up scenarios.
- Response time analysis.
- Thresholds.
- Performance observations.

### 6. Additional Web & Digital Projects

Create space for additional websites and local business projects.

## Project detail page template

Every project should have a dedicated detail page with:

1. Project overview.
2. Problem or objective.
3. My role.
4. Approach and implementation.
5. Tools and technologies.
6. Screenshots and visual evidence.
7. Challenges.
8. Results or learnings.
9. GitHub and live project links.
10. Related projects.

Use dynamic routing and centralized project data rather than creating repetitive hardcoded page components.

Add empty optional fields for future content, but hide sections that have no actual information.

# PHASE 5 — Skills & Technologies

Build a dedicated Skills & Technologies page.

The design should communicate competence without making exaggerated proficiency claims.

## Skill categories

### Quality Assurance

- Manual Testing.
- Functional Testing.
- Regression Testing.
- Exploratory Testing.
- Mobile Application Testing.
- Test Case Design.
- Bug Reporting.
- UAT.

### Automation Testing

- Playwright.
- TypeScript.
- JavaScript.
- UI Automation.
- Test Assertions.
- Test Reporting.

### API Testing

- Postman.
- Axios.
- Supertest.
- REST API Fundamentals.
- Request and Response Validation.

### Performance Testing

- k6.
- Load Testing Fundamentals.
- Virtual Users.
- Performance Metrics.

### Product Analysis

- Google Play Console.
- A/B Testing.
- User Feedback Analysis.
- App Listing Management.
- Product Operations.

### Web Development

- HTML.
- CSS.
- JavaScript.
- React.
- Vite.
- Tailwind CSS.

### Digital Presence

- Google Business Profile.
- Local SEO Fundamentals.
- Google Search Console.
- GA4 Fundamentals.
- Social Media Management.
- Website Development.

### Tools & Workflow

- Git.
- GitHub.
- VS Code.
- Vercel.
- Canva.

## Skill presentation

Organize skills into four groups:

- Practical Experience.
- Comfortable Working With.
- Currently Learning.
- Interested in Exploring.

Allow individual skill status to be updated through a centralized data file.

Avoid arbitrary percentage-based skill bars. Use clear labels and categorized skill cards instead.

Include a section showing the tools I use regularly and links to relevant projects demonstrating their application.

# PHASE 6 — Learning Lab & Progress Tracker

Create a unique Learning Lab that acts as a public learning journal.

It should demonstrate continuous improvement, curiosity, and practical implementation.

## Main learning categories

1. Quality Assurance.
2. Test Automation.
3. API Testing.
4. Performance Testing.
5. Web Development.
6. Digital Marketing & Local SEO.

## Learning dashboard

Create a clean dashboard showing:

- Current learning topics.
- Recently completed topics.
- Topics in progress.
- Planned topics.
- Related projects.

Include category filters and status filters.

## Learning entry structure

Each learning topic should support:

- Topic name.
- Category.
- Learning objective.
- Description.
- Key concepts.
- Practical exercises.
- Resources.
- Implementation notes.
- Related project.
- Status.
- Start date.
- Completion date (optional).

Example entries:

**Playwright Automation**

- Learning objectives: Improve UI automation skills.
- Concepts: Locators, assertions, fixtures, test organization.
- Practice: Automated browser testing.
- Status: In Progress.

**API Testing**

- Learning objectives: Understand API testing workflows.
- Concepts: HTTP methods, headers, authentication, path parameters, environment variables, assertions.
- Practice: Postman collections and automated API checks.
- Status: In Progress.

**Performance Testing**

- Learning objectives: Understand application performance under load.
- Concepts: Virtual users, ramp-up, thresholds, response times.
- Practice: k6 scripts and performance experiments.
- Status: In Progress.

## Interactive progress tracking

Create a lightweight progress tracker.

Requirements:

- Add new learning topics.
- Update learning status.
- Mark topics completed.
- Edit and delete entries.
- Filter by category and status.
- Display completion statistics.
- Show a progress overview.

For the first version, persist user changes using browser localStorage.

Do not introduce authentication or a backend.

Add a clear note explaining that progress is stored locally in the current browser and is not automatically synchronized across devices.

Include sample learning entries as editable starter content, not as falsely completed achievements.

# PHASE 7 — Notes, Insights & Contact

Build the Notes & Insights and Contact pages.

## NOTES & INSIGHTS

Create a lightweight technical blog and personal knowledge-sharing section.

Categories:

- QA & Testing.
- Automation.
- API Testing.
- Performance Testing.
- Web Development.
- Digital Presence.

Potential articles:

- What I Learned While Writing Playwright Tests.
- Understanding API Testing Beyond Status Codes.
- My First Experience with k6.
- Common Challenges in Mobile Application Testing.
- Lessons Learned While Building a Hotel Website.
- Understanding Google Business Profile Optimization.

Each article should support:

- Title.
- Short summary.
- Category.
- Publication date.
- Reading time.
- Cover image (optional).
- Article content.
- Related articles.
- Relevant project links.

Use Markdown or MDX-style content where practical.

Include category filtering and search.

Clearly distinguish published articles from draft notes.

## CONTACT PAGE

Create a clean professional contact page.

Display:

- Name: Shushil Tiwari.
- Email: tiwarisushil826@gmail.com.
- Phone: 9869086252.
- LinkedIn: Editable URL placeholder.
- GitHub: Editable URL placeholder.
- Location: Pokhara, Nepal.

Include a contact form:

- Name.
- Email.
- Subject.
- Message.

Validate required fields and email format.

Do not pretend that a form message has been sent if no backend or email service is configured. Provide a functional mailto fallback or a clearly explained integration-ready state.

Add a professional closing message:

"Have a project, opportunity, or idea you'd like to discuss? Let's connect."

# PHASE 8 — Final Polish, SEO & Deployment Readiness

Now audit and refine the entire website.

Do not redesign or rewrite the existing project unnecessarily. Preserve all working features.

## 1. Visual consistency

- Check typography consistency.
- Fix inconsistent spacing.
- Standardize section widths.
- Ensure consistent card layouts.
- Improve visual hierarchy.
- Verify responsive navigation.
- Remove unnecessary decoration.

## 2. Responsive testing

Verify:

- Small mobile screens.
- Standard mobile screens.
- Tablets.
- Laptop screens.
- Large desktop displays.

Fix:

- Horizontal overflow.
- Broken grids.
- Text clipping.
- Overlapping navigation.
- Incorrect image sizing.
- Unusable interactive controls.

## 3. Functionality testing

Verify:

- All navigation links.
- All project detail routes.
- Project category filters.
- Skill categorization.
- Learning tracker CRUD operations.
- localStorage persistence.
- Notes filtering and search.
- Contact form validation.
- Resume download.
- External links.
- GitHub and LinkedIn links.

Remove broken buttons and nonfunctional interactions.

## 4. SEO

Implement:

- Unique page titles.
- Meta descriptions.
- Canonical URLs when the final domain is configured.
- Open Graph metadata.
- Social sharing images.
- Semantic heading hierarchy.
- Descriptive image alt text.
- Sitemap.xml.
- robots.txt.
- Favicon.
- Structured data for Person and relevant projects where appropriate.

Use the final domain only after it is configured. Do not invent a domain.

## 5. Performance

- Optimize images.
- Lazy-load noncritical images.
- Avoid unnecessary dependencies.
- Minimize layout shifts.
- Keep animations lightweight.
- Ensure fast navigation.
- Check console errors.

## 6. Accessibility

- Keyboard navigation.
- Visible focus states.
- Appropriate contrast.
- Accessible form labels.
- Semantic landmarks.
- Screen-reader-friendly controls.

## 7. Final deployment preparation

Prepare the project for:

- GitHub repository.
- Vercel deployment.
- Custom domain connection.

Verify:

- Production build succeeds.
- Routes work after refresh.
- No missing assets.
- No TypeScript errors.
- No major console errors.

## Final instruction

The finished result should look like a polished, credible personal brand website belonging to a technology professional who works across software quality, product analysis, and independent digital projects.

Prioritize clarity, authenticity, usability, maintainability, and visual quality.

Never fabricate qualifications, employment history, testimonials, client results, metrics, certifications, or technical achievements.

Where information is missing, create clearly identifiable editable placeholders instead of inventing details.
