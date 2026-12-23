export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  role?: string;
  highlights?: string[];
  images?: string[];
  repoUrl?: string;
  npmUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "themepack",
    title: "Themepack",
    description: "Theming toolkit powering 60+ course designs in D2L Brightspace.",
    tags: ["TypeScript", "D2L Brightspace", "Accessibility", "SCSS"],
    role: "Introduced Stylelint and cleaned up CSS specificity across every theme, refactored DOM mutation observers into a shared manager, and built the steps widget, banner animations, and a dark-mode-only view option.",
    highlights: [
      "63 interchangeable per-program themes built on one shared component library",
      "30+ self-initializing, accessible widgets — accordions, tabs, persistent checklists, dark mode, and more",
      "Zero-dependency vanilla TypeScript, so courses never ship a framework runtime to students",
      "Dark mode and other accessibility features injected directly into D2L's shadow DOM",
    ],
    repoUrl: "https://github.com/franreyn/pimaonline-themepack",
    npmUrl: "https://www.npmjs.com/package/@pimaonline/pimaonline-themepack",
  },
  {
    id: "webdocs",
    title: "Webdocs",
    description: "Documentation site for building D2L Brightspace courses with the Themepack.",
    tags: ["Next.js", "React", "Documentation", "CSS"],
    role: "Built the site's foundation — navbar, homepage carousel, docs grid with sticky sidebar and TOC highlighting, and the widgets, utilities, and getting-started pages — then added premade templates and docs for the animation library and new widgets.",
    highlights: [
      "Live, interactive demos of 28 widgets, 10 plugins, and 7 utilities, each with a show-and-copy code snippet",
      "Gallery of 52 program themes with screenshots, descriptions, and layout previews",
      "14 ready-to-paste page templates across one-column, two-column, and statement-of-work layouts",
      "Help guides that walk instructional designers and faculty through adding templates, Panopto, and YouTube to D2L",
    ],
    repoUrl: "https://github.com/franreyn/pimaonline-webdocs",
  },
  {
    id: "code-cleaner",
    title: "Code Cleaner",
    description: "Automation tool that audits, fixes, and formats course markup built with the Themepack.",
    tags: ["Node.js", "Gulp", "React", "Accessibility"],
    role: "Wrote cleaners that strip empty tags, comments, and stray attributes and sync each page's title to its h1, plus log checks for iframe titles, figcaptions, iframe-only pages, and deprecated classes, IDs, and scripts — then refactored the checks into modules and fixed error navigation in the web editor.",
    highlights: [
      "Gulp pipeline that beautifies and cleans entire D2L course packages in one pass",
      "25+ check modules that flag heading order, missing alt text and iframe titles, invalid nesting, and deprecated Themepack markup by line number",
      "React and CodeMirror editor for uploading a course folder, jumping between errors, and saving fixes in place",
      "Files are auto-cleaned on upload and re-scanned after each save, so the error list stays current",
    ],
    repoUrl: "https://github.com/franreyn/code-cleaner",
  },
  {
    id: "course-builder",
    title: "Course Builder",
    description: "Browser extension for building Themepack pages in the D2L Brightspace editor without writing HTML.",
    tags: ["TypeScript", "Chrome Extension", "TinyMCE", "D2L Brightspace"],
    role: "Built the assignments, steps, vocab list, and text + small image widgets, added a banner image tool that runs on Brightspace's own Insert Image dialog, limited widgets to the parts of a page where they belong, and wrote keyboard guards that keep Enter, Backspace, and Delete from breaking a widget's markup.",
    highlights: [
      "Type / on an empty line to search and insert headings, lists, and widgets",
      "14 Themepack widgets, including accordions, tabs, flip cards, columns, and video grids",
      "Floating toolbars to move, duplicate, or delete blocks, with each change undone in one step",
      "One-column, two-column, and three-section starter layouts for new pages",
    ],
  },
  {
    id: "strata-ui",
    title: "Strata UI",
    description: "HTML templating system that turns custom tags into themed, responsive pages for online courses.",
    tags: ["TypeScript", "Custom Elements", "SCSS", "Webpack"],
    role: "Set up the build pipeline — webpack, Sass, and JSX templates rendered to static HTML — and the Docsify docs site with light and dark mode, then built the columns widget, button links, and footer, modularized the JS and CSS, and wrote how-to-use and how-to-dev docs for most widgets.",
    highlights: [
      "Readable custom tags like <accordion-widget> and <callout-widget> that course authors write by hand and the library turns into styled components",
      "Widgets for accordions, tabs, sliders, vocab cards, assignments, callouts, tables, and more",
      "Six color themes built on one shared set of SCSS variables",
      "One- and two-column page layouts generated from JSX templates at build time, with no framework shipped to students",
    ],
    repoUrl: "https://github.com/franreyn/pimaonline-strataui",
    npmUrl: "https://www.npmjs.com/package/@pimaonline/pimaonline-strataui",
  },
];

export interface Tool {
  name: string;
  icon: string;
  /** Center of the icon, as a percentage of the card's width (x) and height (y). */
  x: number;
  y: number;
}

export const TOOLS: Tool[] = [
  { name: "Sass", icon: "/images/tools/sass.svg", x: 22, y: 17.5 },
  { name: "GitHub", icon: "/images/tools/github.svg", x: 41.5, y: 19 },
  { name: "React", icon: "/images/tools/react.svg", x: 58, y: 23 },
  { name: "Next.js", icon: "/images/tools/nextjs.svg", x: 74.5, y: 27 },
  { name: "Webpack", icon: "/images/tools/webpack.svg", x: 92, y: 20 },
  { name: "TypeScript", icon: "/images/tools/typescript.svg", x: 9, y: 36 },
  { name: "JavaScript", icon: "/images/tools/javascript.svg", x: 22.5, y: 56 },
  { name: "CSS3", icon: "/images/tools/css3.svg", x: 87, y: 51.5 },
  { name: "Node.js", icon: "/images/tools/nodejs.svg", x: 74, y: 65 },
  { name: "HTML5", icon: "/images/tools/html5.svg", x: 7, y: 79.5 },
  { name: "Vite", icon: "/images/tools/vitejs.svg", x: 34, y: 81 },
  { name: "npm", icon: "/images/tools/npm.svg", x: 55.5, y: 80 },
  { name: "Figma", icon: "/images/tools/figma.svg", x: 89, y: 81.5 },
];

export interface SocialLink {
  name: string;
  url: string;
  /** SVG path data, drawn on a 24x24 viewBox. */
  iconPath: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/anh-thuphan/",
    iconPath:
      "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    name: "GitHub",
    url: "https://github.com/aphan-webdev",
    iconPath:
      "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
];
