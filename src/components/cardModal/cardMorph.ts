import { flushSync } from "react-dom";
import { modalColor } from "../../data/cards";

const morphName = "card-morph";
const morphingCards = new Set<HTMLElement>();
let latestMorph = 0;

type MorphDirection = "open" | "close";

/* Applies a card modal state update inside a view transition, so the card grows into the modal or the modal shrinks back into the card. */
export const morphCard = (
  card: HTMLElement | null,
  color: string,
  direction: MorphDirection,
  update: () => void,
) => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (!card || !("startViewTransition" in document) || reduceMotion) {
    update();
    return;
  }

  const opening = direction === "open";
  const root = document.documentElement;
  root.style.setProperty("--card-morph-from", opening ? color : modalColor(color));
  root.style.setProperty("--card-morph-to", opening ? modalColor(color) : color);
  const morphId = ++latestMorph;
  morphingCards.add(card);
  root.classList.add("card-morphing");
  card.style.borderColor = "transparent";

  if (opening) card.style.viewTransitionName = morphName;
  const transition = document.startViewTransition(() => {
    card.style.viewTransitionName = opening ? "" : morphName;
    flushSync(update);
  });
  transition.finished.finally(() => {
    if (morphId !== latestMorph) return;
    for (const morphed of morphingCards) {
      morphed.style.viewTransitionName = "";
      morphed.style.borderColor = "";
    }
    morphingCards.clear();
    root.classList.remove("card-morphing");
  });
};
