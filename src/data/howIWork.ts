import type { EntryLink } from "./links";

export type WorkArea = {
  area: string;
  title: string;
  paragraphs: string[];
  code?: string;
  links: EntryLink[];
};

const solverSnippet = `// Try one across word: check each of its letters against the down word crossing it
for (offset, &letter) in word.iter().enumerate() {
    // Skip squares with no down word crossing them
    if let Some((down_slot, down_pos)) = crossings[offset] {
        let letter_idx = (letter - b'A') as usize;
        // Lookup table: every down word with this letter at this position
        let matches = &words_with_letter_at[down_slot][down_pos][letter_idx];
        // Keep only down words with this letter at this position
        let remaining = intersect_sorted(&down_candidates[down_slot], matches);
        if remaining.is_empty() {
            // No down word fits: undo and move on to the next across word
            *down_candidates = saved.clone();
            continue 'word;
        }
        down_candidates[down_slot] = remaining;
    }
}`;

export const workAreas: WorkArea[] = [
  {
    area: "Frontend",
    title: "Behind the Design",
    paragraphs: [
      "I typically use Figma to design mockups before beginning development. This portfolio itself started as a Figma mockup. You can explore that orignal mockup below where I outline the inspiration, design decisions, color palette, and overall layout.",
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
    title: "Generating a crossword every day",
    paragraphs: [
      "Every Morning Mini puzzle starts as an empty 5×5 layout. A Rust solver, compiled to WebAssembly, fills it by placing across words one at a time. After each letter, it narrows the list of down words that could still cross that square, using a lookup table built up front, so each check is a quick merge of two sorted lists instead of a scan of every word.",
      "If any down slot runs out of options, the word is rejected right away instead of searched deeper. The solver always fills the most constrained slot first, which keeps fully open grids from turning into an endless search. It fills each grid from a list of about 7,700 words, typically in under 2 seconds on a phone.",
    ],
    code: solverSnippet,
    links: [{ label: "Play Morning Mini", href: "http://morningmini.com" }],
  },
  {
    area: "Collaboration",
    title: "Working directly with internal teams",
    paragraphs: [
      "At RDO, my role is to work closely with internal teams and help them get the features they need, more hands-on than a typical developer role. I learn how the people using a tool actually work, then shape the feature around that, and I stay in touch after it ships so it keeps fitting how they work.",
    ],
    links: [],
  },
];
