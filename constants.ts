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
  bg: string;
  text: string;
  abbr: string;
}

export const TOOLS: Tool[] = [
  { name: "Sass", bg: "rgba(207, 100, 154, 1)", text: "rgba(255, 255, 255, 1)", abbr: "Sass" },
  { name: "GitHub", bg: "rgba(36, 41, 46, 1)", text: "rgba(255, 255, 255, 1)", abbr: "GH" },
  { name: "React", bg: "rgba(32, 35, 42, 1)", text: "rgba(97, 218, 251, 1)", abbr: "⚛" },
  { name: "Next.js", bg: "rgba(0, 0, 0, 1)", text: "rgba(255, 255, 255, 1)", abbr: "N" },
  { name: "Tailwind", bg: "rgba(14, 165, 233, 1)", text: "rgba(255, 255, 255, 1)", abbr: "TW" },
  { name: "Neovim", bg: "rgba(87, 161, 67, 1)", text: "rgba(255, 255, 255, 1)", abbr: "NV" },
  { name: "TypeScript", bg: "rgba(49, 120, 198, 1)", text: "rgba(255, 255, 255, 1)", abbr: "TS" },
  { name: "JavaScript", bg: "rgba(247, 223, 30, 1)", text: "rgba(0, 0, 0, 1)", abbr: "JS" },
  { name: "HTML5", bg: "rgba(227, 79, 38, 1)", text: "rgba(255, 255, 255, 1)", abbr: "H5" },
  { name: "Vite", bg: "rgba(100, 108, 255, 1)", text: "rgba(255, 255, 255, 1)", abbr: "⚡" },
  { name: "Figma", bg: "rgba(162, 89, 255, 1)", text: "rgba(255, 255, 255, 1)", abbr: "F" },
  { name: "CSS3", bg: "rgba(41, 101, 241, 1)", text: "rgba(255, 255, 255, 1)", abbr: "CSS" },
];
