import morningMini from "../assets/images/morningMini.jpg";
import devNoteSync from "../assets/images/devNoteSync.jpg";
import athena from "../assets/images/athena.jpg";
import glacialRetrievers from "../assets/images/glacialRetrievers.jpg";
import fora from "../assets/images/fora.jpg";

export type ProjectLink = {
  label: string;
  href?: string;
};

export type Project = {
  id: string;
  name: string;
  note?: string;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
  tech: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    id: "morningMini",
    name: "Morning Mini Crossword",
    image: morningMini,
    imageAlt: "Morning Mini crossword puzzle",
    description:
      "A full-stack daily mini crossword with accounts, leaderboards, and ranked puzzles, played by 100+ users with 650+ puzzles solved. Every puzzle is generated autonomously with a Rust/WebAssembly engine building the grid, AI writing the clues, and cloud automation publishing a new puzzle each day.",
    highlights: [],
    tech: ["React", "TypeScript", "Rust", "WebAssembly", "Firebase"],
    links: [
      { label: "Live Site", href: "http://morningmini.com" },
      {
        label: "Demo Video",
        href: "https://drive.google.com/file/d/1JQgnbzuVLAYMd4OZE5YJy9fP1tenMZ-s/view?usp=drive_link",
      },
    ],
  },
  {
    id: "glacialRetrievers",
    name: "Glacial Retrievers",
    image: glacialRetrievers,
    imageAlt: "Glacial Retrievers website home page",
    description:
      "A client website in development for a dog breeding, training, and boarding business, with a private admin dashboard and booking calendar for the owner. It replaces paper contracts with digital signing: the admin uploads PDF templates and sends customers a one-time, account-free signing link. Each dog's page serves its own Open Graph metadata, so listings shared to Facebook show rich previews with the dog's photo and details.",
    highlights: [],
    tech: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Firebase",
      "Google Cloud Run",
    ],
    links: [
      { label: "Preview Site", href: "https://glacial-retrievers.web.app" },
    ],
  },
  {
    id: "devNoteSync",
    name: "DevNote Sync",
    image: devNoteSync,
    imageAlt: "DevNote Sync quick notes window",
    description:
      "A developer tool for Azure DevOps that attaches private developer notes to real work items. Built on Tauri and Rust, this desktop application syncs automatically with the Azure DevOps REST API while storing everything locally. Packaged and released as an installable app for Windows and macOS.",
    highlights: [],
    tech: [
      "React",
      "TypeScript",
      "Tauri",
      "Rust",
      "Azure DevOps API",
      "IndexedDB",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/LanceBalstad/quick-notes" },
      {
        label: "Demo Video",
        href: "https://drive.google.com/file/d/1fzUTFjACnCuy6S4guuWfWlM-X_npeWnr/view",
      },
      {
        label: "Download",
        href: "https://github.com/LanceBalstad/quick-notes/releases/tag/v1.0.2",
      },
    ],
  },
  {
    id: "athena",
    name: "Athena Student Hub",
    image: athena,
    imageAlt: "Athena Student Hub mentor dashboard",
    description:
      "A capstone project that gives mentors and their students one place to manage lessons, standups, and progress. Built with a four-person team, where I designed the database schema and implemented authentication and core student-facing features.",
    highlights: [],
    tech: ["Angular", ".NET", "SQL Server"],
    links: [
      { label: "GitHub", href: "https://github.com/Jesse175/AthenaAPI" },
      {
        label: "Demo Video",
        href: "https://drive.google.com/file/d/1LNM3CLH6tNFwOuG8orp9-NF8_CYGvIOW/view?usp=sharing",
      },
      {
        label: "Project Details",
        href: "https://docs.google.com/presentation/d/13DLKYZCHUSYXvJxIVJBeda9xWT_WB1XcO6p61w7q0Ek/edit?usp=sharing",
      },
    ],
  },
  {
    id: "fora",
    name: "Fora",
    image: fora,
    imageAlt: "Fora customer data table",
    description:
      "My master's project, exploring why NoSQL fits flexible, user-defined data better than SQL. Users import tables with any set of columns and edit them freely, stored schema-free in Firestore, with an AI chat powered by the OpenAI API for asking questions about the data.",
    highlights: [],
    tech: ["React", "TypeScript", "Firebase", "OpenAI API"],
    links: [
      { label: "GitHub", href: "https://github.com/LanceBalstad/Fora" },
      {
        label: "Demo Video",
        href: "https://drive.google.com/file/d/1mcPU7dk7iMPKkUbz3PZBrSGWKnJkHxnJ/view",
      },
    ],
  },
];

export const getProject = (id: string) => {
  const project = projects.find((candidate) => candidate.id === id);
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
};
