# Alisson T. Bucchi — Quality & Data Engineering Portfolio

A responsive personal portfolio presenting Alisson T. Bucchi's work and interests across Quality Engineering, test automation, data engineering, analytics, and software reliability.

The site brings professional experience, selected projects, technical skills, certifications, testimonials, and contact links together in a single-page experience.

## Contents

- [Highlights](#highlights)
- [Portfolio sections](#portfolio-sections)
- [Technology](#technology)
- [Getting started](#getting-started)
- [Available commands](#available-commands)
- [Project structure](#project-structure)
- [Updating portfolio content](#updating-portfolio-content)
- [Deployment](#deployment)
- [Contact](#contact)

## Highlights

- Responsive layout for mobile, tablet, and desktop screens.
- Dark visual theme with blue accents and locally bundled Poppins fonts.
- Animated section reveals and interactive elements, with reduced-motion preferences respected.
- Filterable project cards grouped by Featured, Quality Engineering, Data Engineering, and AI & Analytics.
- Interactive testimonial carousel.
- Direct links to project repositories, LinkedIn, email, and the resume.
- Vercel Analytics and Speed Insights integrations.

## Portfolio sections

The page is rendered as a single application with anchored navigation:

1. **Hero** — professional focus, engineering illustration, and calls to action.
2. **About Me** — profile, introduction, and engineering approach.
3. **Professional Experience** — quality assurance work across security, performance, observability, and CI/CD.
4. **Featured Projects** — project cards with category filters, technology labels, repository links, and available demos.
5. **Technical Expertise** — grouped technologies for core skills, data and analytics, supporting technologies, and current learning.
6. **Certifications & Learning** — credentials and current areas of exploration.
7. **Testimonials & Contact** — rotating testimonials and contact actions.
8. **Footer** — profile links and copyright notice.

## Technology

- **React 19** for the user interface.
- **Vite 6** for local development and production builds.
- **Tailwind CSS 4** through the Vite plugin for styling.
- **Motion** for animations and transitions.
- **Lucide React** and Font Awesome styles for icons.
- **Poppins** loaded locally from Fontsource.
- **Vercel Analytics** and **Vercel Speed Insights** integrations.

The portfolio content and project data are currently maintained in the React components. No backend service or environment variables are required to run the site locally.

## Getting started

### Prerequisites

- Node.js 18 or later
- npm
- Git

### Install and run

```bash
git clone https://github.com/alisson-t-bucchi/portfolio-react-js.git
cd portfolio-react-js
npm ci
npm run dev
```

Vite starts the development server and opens the site in a browser. The terminal prints the local URL; by default it is usually `http://localhost:5173`.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create the optimized production build in `dist/`. |
| `npm run preview` | Serve the production build locally for review. Run `npm run build` first. |
| `npm run lint` | Run ESLint across the project. |

## Project structure

```text
.
├── public/                 # Static files served as-is
├── src/
│   ├── assets/
│   │   ├── icons/          # Technology and interface icons
│   │   ├── images/         # Profile, project, and section imagery
│   │   └── videos/         # Project demo media
│   ├── components/
│   │   ├── AboutMe.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Layout.jsx
│   │   ├── PortfolioHighlights.jsx
│   │   ├── ProjectCardsNew.jsx
│   │   ├── Reveal.jsx
│   │   ├── TechStack.jsx
│   │   └── Testimonials.jsx
│   ├── App.jsx             # Page composition
│   ├── index.css           # Tailwind import, fonts, and global styles
│   └── main.jsx            # React application entry point
├── index.html              # HTML shell and page metadata
├── package.json            # Dependencies and npm scripts
├── tailwind.config.js
└── vite.config.js
```

## Updating portfolio content

- **Profile and approach:** edit the text and profile image in `src/components/AboutMe.jsx`.
- **Hero content:** edit `src/components/HeroSection.jsx`.
- **Experience and certifications:** edit the data and markup in `src/components/PortfolioHighlights.jsx`.
- **Project cards and filters:** update the project data and category definitions in `src/components/ProjectCardsNew.jsx`. Place referenced images and videos under `src/assets/`.
- **Skills and technology icons:** update the grouped data in `src/components/TechStack.jsx`.
- **Testimonials and contact links:** update the testimonial data and links in `src/components/Testimonials.jsx`.
- **Navigation and footer:** update `src/components/Layout.jsx`.
- **Page title and description:** update the metadata in `index.html`.

Use locally imported assets where possible so Vite can include and optimize them in the production build.

## Deployment

Build the site with:

```bash
npm run build
```

The generated static site is placed in `dist/`. Deploy that directory to a static hosting provider such as Vercel, Netlify, or GitHub Pages, configuring the build command as `npm run build` and the output directory as `dist`.

## Contact

- **LinkedIn:** [Alisson T. Bucchi](https://www.linkedin.com/in/alisson-tex-bucchi/)
- **GitHub:** [alisson-t-bucchi](https://github.com/alisson-t-bucchi)
- **Email:** [alisson.bucchi@outlook.com](mailto:alisson.bucchi@outlook.com)
- **Resume:** [View professional resume](https://issuu.com/alisson-tech-dev/docs/professional_skills_documents_alisson)
