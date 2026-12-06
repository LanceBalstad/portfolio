import { useState } from "react";
import type { KeyboardEvent } from "react";
import { traceSolver } from "./solverTrace";
import type { Lookup, SolverStep } from "./solverTrace";
import { demoLayout, demoSeed, demoWords } from "../../data/solverDemo";
import "./solverDemo.css";

const trace = traceSolver(demoLayout, demoWords, demoSeed);

const cellClass = (step: SolverStep, row: number, col: number) => {
  const classes = ["solver-demo-cell"];
  if (!trace.layout[row][col])
    return "solver-demo-cell solver-demo-cell-blocked";

  const { trial, downColumn } = step;
  if (
    trial &&
    row === trial.row &&
    col >= trial.col &&
    col < trial.col + trial.word.length
  ) {
    const offset = col - trial.col;
    if (trial.removed) classes.push("solver-demo-cell-removed");
    else if (trial.failedAt === undefined) classes.push("solver-demo-cell-new");
    else if (offset === trial.failedAt) classes.push("solver-demo-cell-failed");
    else if (offset < trial.failedAt) classes.push("solver-demo-cell-checked");
    else classes.push("solver-demo-cell-unchecked");
  }
  if (downColumn !== undefined) {
    const slot = trace.downSlots[downColumn];
    if (col === slot.col && row >= slot.row && row < slot.row + slot.length) {
      classes.push("solver-demo-cell-new");
    }
  }
  return classes.join(" ");
};

const cellLetter = (step: SolverStep, row: number, col: number) => {
  const { trial } = step;
  if (
    trial &&
    row === trial.row &&
    col >= trial.col &&
    col < trial.col + trial.word.length
  ) {
    return trial.word[col - trial.col];
  }
  return step.grid[row][col];
};

const Grid = ({ step }: { step: SolverStep }) => (
  <div className="solver-demo-grid" aria-label="Crossword grid">
    <div className="solver-demo-grid-row">
      <span className="solver-demo-grid-label" />
      {trace.layout[0].map((_, col) => (
        <span key={col} className="solver-demo-grid-label">
          {col + 1}
        </span>
      ))}
    </div>
    {trace.layout.map((cells, row) => (
      <div key={row} className="solver-demo-grid-row">
        <span className="solver-demo-grid-label">{row + 1}</span>
        {cells.map((_, col) => (
          <span key={col} className={cellClass(step, row, col)}>
            {cellLetter(step, row, col)}
          </span>
        ))}
      </div>
    ))}
  </div>
);

const DownOptions = ({ step }: { step: SolverStep }) => (
  <div className="solver-demo-down">
    <h4>Down options</h4>
    <ul>
      {trace.downSlots.map((slot, index) => {
        const words = step.downCandidates[index].map(
          (wordIndex) =>
            `${wordIndex + 1}: ${trace.wordsByLength.get(slot.length)![wordIndex]}`,
        );
        const changed =
          step.changedSlots.includes(index) || step.downColumn === index;
        return (
          <li
            key={index}
            className={changed ? "solver-demo-down-changed" : undefined}
          >
            <span className="solver-demo-down-label">
              Col {slot.col + 1}
              <small>{slot.length} letters</small>
            </span>
            <span
              className={words.length ? undefined : "solver-demo-down-empty"}
            >
              {words.length ? words.join(", ") : "none"}
            </span>
          </li>
        );
      })}
    </ul>
  </div>
);

const WordList = ({ step }: { step: SolverStep }) => (
  <div className="solver-demo-words">
    <h4>Words</h4>
    {[...trace.wordsByLength].map(([length, words]) => (
      <div key={length} className="solver-demo-word-group">
        <h5>{length} letters</h5>
        <ol>
          {words.map((word, index) => {
            const isCurrent = step.trial?.word === word;
            const state =
              step.rejectedWord === word
                ? "solver-demo-word-rejected"
                : isCurrent
                  ? "solver-demo-word-current"
                  : step.placedWords.includes(word)
                    ? "solver-demo-word-placed"
                    : undefined;
            return (
              <li key={word} className={state}>
                <span className="solver-demo-word-number">{index + 1}</span>
                {word}
              </li>
            );
          })}
        </ol>
      </div>
    ))}
  </div>
);

const alphabet = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

const ordinalLabels = ["1st", "2nd", "3rd", "4th", "5th"];

const isLookup = (
  lookup: Lookup | undefined,
  length: number,
  pos: number,
  letter: string,
) =>
  !!lookup &&
  lookup.length === length &&
  lookup.pos === pos &&
  lookup.letter === letter;

const LookupTable = ({ step }: { step: SolverStep }) => {
  const failed =
    step.kind === "rejected"
      ? step.lookups[step.lookups.length - 1]
      : undefined;
  const usedLetters = new Set(step.lookups.map((lookup) => lookup.letter));
  const groups = [...trace.positionIndex];

  return (
    <div className="solver-demo-lookup">
      <h4>Lookup table</h4>
      <p className="solver-demo-lookup-note">
        Which words have each letter in each position. The numbers in each cell
        match the numerical ids for each word in the word list. list.
      </p>
      {step.lookups.length === 0 && (
        <p className="solver-demo-lookup-empty">
          This step doesn't use the lookup table.
        </p>
      )}
      <div className="solver-demo-table-scroll">
        <table className="solver-demo-table">
          <thead>
            <tr>
              <th />
              {groups.map(([length, positions]) => (
                <th
                  key={length}
                  colSpan={positions.length}
                  className="solver-demo-table-group"
                >
                  {length}-letter words
                </th>
              ))}
            </tr>
            <tr>
              <th />
              {groups.map(([length, positions]) =>
                positions.map((_, pos) => (
                  <th
                    key={`${length}-${pos}`}
                    scope="col"
                    className={
                      pos === 0 ? "solver-demo-table-group-start" : undefined
                    }
                  >
                    {ordinalLabels[pos]}
                  </th>
                )),
              )}
            </tr>
          </thead>
          <tbody>
            {alphabet.map((letter) => (
              <tr
                key={letter}
                className={
                  usedLetters.has(letter) ? "solver-demo-row-used" : undefined
                }
              >
                <th scope="row">{letter}</th>
                {groups.map(([length, positions]) =>
                  positions.map((byLetter, pos) => {
                    const classes = [];
                    if (pos === 0)
                      classes.push("solver-demo-table-group-start");
                    if (isLookup(failed, length, pos, letter)) {
                      classes.push("solver-demo-table-failed");
                    } else if (
                      step.lookups.some((lookup) =>
                        isLookup(lookup, length, pos, letter),
                      )
                    ) {
                      classes.push("solver-demo-table-hit");
                    }
                    return (
                      <td
                        key={`${length}-${pos}`}
                        className={classes.join(" ") || undefined}
                      >
                        {byLetter
                          .get(letter)
                          ?.map((index) => index + 1)
                          .join(",")}
                      </td>
                    );
                  }),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

type SolverDemoProps = {
  onBack: () => void;
};

const SolverDemo = ({ onBack }: SolverDemoProps) => {
  const [stepIndex, setStepIndex] = useState(0);
  const step = trace.steps[stepIndex];
  const lastIndex = trace.steps.length - 1;

  const move = (delta: number) =>
    setStepIndex((index) => Math.min(Math.max(index + delta, 0), lastIndex));

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };

  return (
    <div className="solver-demo" onKeyDown={handleKeyDown}>
      <div className="solver-demo-top">
        <button type="button" className="solver-demo-back" onClick={onBack}>
          ← Back
        </button>
        <span className="solver-demo-count">
          Step {stepIndex + 1} of {trace.steps.length}
        </span>
      </div>

      <div className="solver-demo-panels">
        <div className="solver-demo-board">
          <Grid step={step} />
          <DownOptions step={step} />
        </div>
        <WordList step={step} />
        <LookupTable step={step} />
      </div>

      <div className="solver-demo-footer">
        <p className="solver-demo-caption" aria-live="polite">
          {step.caption}
        </p>
        <div className="solver-demo-nav">
          <button
            type="button"
            aria-label="Previous step"
            disabled={stepIndex === 0}
            onClick={() => move(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next step"
            disabled={stepIndex === lastIndex}
            onClick={() => move(1)}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
};

export default SolverDemo;
