export type Slot = { row: number; col: number; length: number };

export type Lookup = {
  slot: number;
  length: number;
  pos: number;
  letter: string;
};

export type Trial = {
  row: number;
  col: number;
  word: string;
  failedAt?: number;
  removed?: boolean;
};

export type StepKind =
  | "start"
  | "rejected"
  | "placed"
  | "backtrack"
  | "down"
  | "downFailed"
  | "done";

export type SolverStep = {
  kind: StepKind;
  caption: string;
  grid: string[][];
  trial?: Trial;
  downColumn?: number;
  downCandidates: number[][];
  changedSlots: number[];
  lookups: Lookup[];
  placedWords: string[];
  rejectedWord?: string;
};

export type PositionIndex = Map<number, Map<string, number[]>[]>;

export type SolverTrace = {
  layout: boolean[][];
  acrossSlots: Slot[];
  downSlots: Slot[];
  wordsByLength: Map<number, string[]>;
  positionIndex: PositionIndex;
  steps: SolverStep[];
};

const size = 5;

const ordinals = ["1st", "2nd", "3rd", "4th", "5th"];

const createRandom = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const findSlots = (layout: boolean[][], across: boolean) => {
  const slots: Slot[] = [];
  for (let line = 0; line < size; line++) {
    let index = 0;
    while (index < size) {
      const open = (i: number) => (across ? layout[line][i] : layout[i][line]);
      if (!open(index)) {
        index++;
        continue;
      }
      const start = index;
      while (index < size && open(index)) index++;
      const length = index - start;
      if (length >= 2) {
        slots.push(
          across
            ? { row: line, col: start, length }
            : { row: start, col: line, length },
        );
      }
    }
  }
  return slots;
};

const wordVariants = (word: string) => {
  const variants = [`${word}S`, `${word}ES`, `${word}ED`];
  if (word.length > 1 && word.endsWith("S")) variants.push(word.slice(0, -1));
  if (word.length > 2 && word.endsWith("ES")) variants.push(word.slice(0, -2));
  if (word.length > 2 && word.endsWith("ED")) variants.push(word.slice(0, -2));
  return variants;
};

const intersectSorted = (a: number[], b: number[]) => {
  const out: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      out.push(a[i]);
      i++;
      j++;
    } else if (a[i] < b[j]) {
      i++;
    } else {
      j++;
    }
  }
  return out;
};

const joinList = (items: string[]) =>
  items.length <= 1
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/* Replays the Rust grid solver in TypeScript, recording a snapshot after every word it tries. */
export const traceSolver = (
  layoutString: string,
  words: string[],
  seed: number,
): SolverTrace => {
  const random = createRandom(seed);
  const layout = Array.from({ length: size }, (_, row) =>
    Array.from(
      { length: size },
      (_, col) => layoutString[row * size + col] === "B",
    ),
  );

  const wordsByLength = new Map<number, string[]>();
  for (const word of words) {
    const upper = word.toUpperCase();
    if (!/^[A-Z]+$/.test(upper)) continue;
    wordsByLength.set(upper.length, [
      ...(wordsByLength.get(upper.length) ?? []),
      upper,
    ]);
  }

  const acrossSlots = findSlots(layout, true);
  const downSlots = findSlots(layout, false);

  const positionIndex: PositionIndex = new Map();
  for (const [length, group] of wordsByLength) {
    positionIndex.set(
      length,
      Array.from({ length }, (_, pos) => {
        const byLetter = new Map<string, number[]>();
        group.forEach((word, index) => {
          byLetter.set(word[pos], [...(byLetter.get(word[pos]) ?? []), index]);
        });
        return new Map([...byLetter].sort(([a], [b]) => a.localeCompare(b)));
      }),
    );
  }

  const crossings = acrossSlots.map((slot) =>
    Array.from({ length: slot.length }, (_, offset) => {
      const col = slot.col + offset;
      const down = downSlots.findIndex(
        (candidate) =>
          candidate.col === col &&
          candidate.row <= slot.row &&
          slot.row < candidate.row + candidate.length,
      );
      return down === -1
        ? null
        : { slot: down, pos: slot.row - downSlots[down].row };
    }),
  );

  const grid = Array.from({ length: size }, () => Array<string>(size).fill(""));
  const acrossWords: (string | null)[] = acrossSlots.map(() => null);
  const downWords: (string | null)[] = downSlots.map(() => null);
  const used = new Set<string>();
  let downCandidates = downSlots.map((slot) =>
    (wordsByLength.get(slot.length) ?? []).map((_, index) => index),
  );
  const steps: SolverStep[] = [];
  let previousSlot: number | null = null;
  let deadEnd = "";

  const downWord = (slot: number, index: number) =>
    wordsByLength.get(downSlots[slot].length)![index];

  const record = (
    step: Omit<
      SolverStep,
      "grid" | "downCandidates" | "placedWords" | "changedSlots"
    > & {
      changedSlots?: number[];
    },
    candidates = downCandidates,
  ) => {
    steps.push({
      changedSlots: [],
      ...step,
      grid: grid.map((row) => [...row]),
      downCandidates: candidates.map((list) => [...list]),
      placedWords: [...acrossWords, ...downWords].filter(
        (word): word is string => !!word,
      ),
    });
  };

  const fillDown = (): boolean => {
    const downUsed = new Set<string>();
    for (let slot = 0; slot < downSlots.length; slot++) {
      const { row, col, length } = downSlots[slot];
      const candidates = downCandidates[slot];
      const start = Math.floor(random() * candidates.length);
      const options = candidates.map((_, i) =>
        downWord(slot, candidates[(start + i) % candidates.length]),
      );
      const word = options.find(
        (option) => !used.has(option) && !downUsed.has(option),
      );
      const intro =
        slot === 0
          ? "Every row is filled, so each column now picks its down word. "
          : "";

      if (!word) {
        record({
          kind: "downFailed",
          caption: `${intro}Column ${col + 1} has no option left that isn't already in the puzzle, so this grid can't be finished.`,
          downColumn: slot,
          lookups: [],
        });
        downWords.fill(null);
        deadEnd = "the columns couldn't be filled without repeating a word";
        return false;
      }

      wordVariants(word).forEach((variant) => downUsed.add(variant));
      downUsed.add(word);
      downWords[slot] = word;
      for (let offset = 0; offset < length; offset++)
        grid[row + offset][col] = word[offset];
      record({
        kind: "down",
        caption:
          candidates.length === 1
            ? `${intro}Column ${col + 1} gets ${word}, its only option left.`
            : `${intro}Column ${col + 1} picks ${word} from its ${candidates.length} remaining options.`,
        downColumn: slot,
        lookups: [],
      });
    }
    return true;
  };

  const solve = (): boolean => {
    if (acrossWords.every((word) => word)) return fillDown();

    let best = -1;
    let bestScore = Infinity;
    acrossWords.forEach((word, index) => {
      if (word) return;
      const counts = crossings[index]
        .filter((crossing) => crossing)
        .map((crossing) => downCandidates[crossing!.slot].length);
      const score = counts.length ? Math.min(...counts) : Infinity;
      if (score < bestScore) {
        best = index;
        bestScore = score;
      }
    });

    const slot = acrossSlots[best];
    const candidates = wordsByLength.get(slot.length) ?? [];
    if (!candidates.length) return false;

    const start = Math.floor(random() * candidates.length);
    const saved = downCandidates.map((list) => [...list]);
    let announced = false;

    const slotIntro = () => {
      if (announced || previousSlot === best) return "";
      announced = true;
      previousSlot = best;
      return steps.length === 1
        ? `Every column starts with all of its words, so the solver begins with row ${slot.row + 1}. `
        : `Row ${slot.row + 1} is next, because the columns it crosses have the fewest options left. `;
    };

    for (let i = 0; i < candidates.length; i++) {
      const word = candidates[(start + i) % candidates.length];
      if (used.has(word)) continue;

      const lookups: Lookup[] = [];
      const changedSlots: number[] = [];
      let failure: { offset: number; slot: number; pos: number } | null = null;

      for (let offset = 0; offset < word.length; offset++) {
        const crossing = crossings[best][offset];
        if (!crossing) continue;
        const letter = word[offset];
        const down = downSlots[crossing.slot];
        lookups.push({
          slot: crossing.slot,
          length: down.length,
          pos: crossing.pos,
          letter,
        });
        changedSlots.push(crossing.slot);
        const matches =
          positionIndex.get(down.length)?.[crossing.pos].get(letter) ?? [];
        const remaining = intersectSorted(
          downCandidates[crossing.slot],
          matches,
        );
        downCandidates[crossing.slot] = remaining;
        if (!remaining.length) {
          failure = { offset, slot: crossing.slot, pos: crossing.pos };
          break;
        }
      }

      if (failure) {
        const letter = word[failure.offset];
        const column = downSlots[failure.slot].col + 1;
        record({
          kind: "rejected",
          caption: `${slotIntro()}Trying ${word} in row ${slot.row + 1}: its ${ordinals[failure.offset]} letter, ${letter}, leaves column ${column} with no remaining word that has ${letter} as its ${ordinals[failure.pos]} letter. Rejected.`,
          trial: {
            row: slot.row,
            col: slot.col,
            word,
            failedAt: failure.offset,
          },
          changedSlots,
          lookups,
          rejectedWord: word,
        });
        downCandidates = saved.map((list) => [...list]);
        continue;
      }

      for (let offset = 0; offset < word.length; offset++) {
        grid[slot.row][slot.col + offset] = word[offset];
      }
      used.add(word);
      wordVariants(word).forEach((variant) => used.add(variant));
      acrossWords[best] = word;

      const narrowings = changedSlots
        .filter((down) => downCandidates[down].length < saved[down].length)
        .map((down) => {
          const remaining = downCandidates[down];
          const column = `column ${downSlots[down].col + 1}`;
          return remaining.length === 1
            ? `${column} to ${downWord(down, remaining[0])}`
            : `${column} to ${remaining.length} options`;
        });
      const narrowed = narrowings.length
        ? `That narrows ${joinList(narrowings)}.`
        : "Its letters match what every column already expects, so nothing narrows.";
      record({
        kind: "placed",
        caption: `${slotIntro()}${word} fits in row ${slot.row + 1}. ${narrowed}`,
        trial: { row: slot.row, col: slot.col, word },
        changedSlots: changedSlots.filter(
          (down) => downCandidates[down].length < saved[down].length,
        ),
        lookups,
      });

      if (solve()) return true;

      for (let offset = 0; offset < word.length; offset++) {
        grid[slot.row][slot.col + offset] = "";
      }
      used.delete(word);
      wordVariants(word).forEach((variant) => used.delete(variant));
      acrossWords[best] = null;
      downCandidates = saved.map((list) => [...list]);
      record({
        kind: "backtrack",
        caption: `Dead end: ${deadEnd}. The solver takes ${word} back out of row ${slot.row + 1} and tries the next word there.`,
        trial: { row: slot.row, col: slot.col, word, removed: true },
        lookups: [],
        rejectedWord: word,
      });
      previousSlot = best;
      announced = true;
    }

    downCandidates = saved;
    deadEnd = `no word fits in row ${slot.row + 1}`;
    return false;
  };

  record({
    kind: "start",
    caption:
      "An empty grid. Every column could still hold any word of its length. Each row tries words starting from a random spot in the list; the spots are fixed here so the demo plays out the same way every time. The real solver checks one letter at a time, but each step here covers a whole word.",
    lookups: [],
  });

  if (solve()) {
    record({
      kind: "done",
      caption:
        "Solved. Every row and column is a real word, and no word appears twice.",
      lookups: [],
    });
  }

  return {
    layout,
    acrossSlots,
    downSlots,
    wordsByLength,
    positionIndex,
    steps,
  };
};
