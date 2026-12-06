import type { EntryLink } from "./links";

export type WorkArea = {
  area: string;
  title: string;
  paragraphs: string[];
  links: EntryLink[];
  hasSolverDemo?: boolean;
};

export const workAreas: WorkArea[] = [
  {
    area: "Frontend",
    title: "Behind the Design",
    paragraphs: [
      "I typically use Figma to design mockups before beginning development. This portfolio itself started as a Figma mockup. You can explore that original mockup below, where I outline the inspiration, design decisions, color palette, and overall layout.",
    ],
    links: [
      {
        label: "Figma File",
        href: "https://www.figma.com/design/4gNZ4SLPOKLyRruWdr4Zl8/Portfolio",
      },
    ],
  },
  {
    area: "Backend",
    title: "Crossword Generator Logic",
    paragraphs: [
      "For my Morning Mini project, I built a crossword generation engine in Rust and compiled it to WebAssembly.",
      "The algorithm uses a lookup table to quickly narrow down the possible vertical words that can intersect each letter of the horizontal word. It places one horizontal word at a time and checks it letter by letter, rejecting it as soon as a letter leaves a vertical slot with no options. When no word fits a row, it recursively backtracks and tries the next word in an earlier row. It also uses a heuristic to fill the most constrained row first.",
      "While working with complex algorithms like this, I find it helpful to visualize the process step by step. When looking at code for the first time, I often utilize AI to help me understand the logic and flow of the algorithm. I find that AI is a great tutor in this way, as it's able to figure out where I'm confused faster than I could by looking at the algorithm alone. I'll also have AI create a visual demo like the one below to help me visualize the process. To internalize it, I'll type out each step in my own words.",
    ],
    links: [],
    hasSolverDemo: true,
  },
  {
    area: "Collaboration",
    title: "Working Directly with Internal Teams",
    paragraphs: [
      "At work, I collaborate closely with internal teams to build features around their needs. I've learned that what someone initially asks for isn't always the best solution to the problem they're trying to solve. I try to look beyond the request, anticipate what would make their workflow better, and often bring alternative ideas or mockups back to them before development begins. After a feature ships, I'll stay in touch to ensure it meets their needs.",
    ],
    links: [],
  },
];
