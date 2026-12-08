export type CardId =
  | "experience"
  | "project1"
  | "project2"
  | "curious";

type CardInfo = {
  title: string;
  modalTitle?: string;
  color: string;
};

export const cards: Record<CardId, CardInfo> = {
  experience: { title: "Experience", color: "#ad978c" },
  project1: { title: "Morning Mini", modalTitle: "Projects", color: "#a89dac" },
  project2: {
    title: "Glacial Retrievers",
    modalTitle: "Projects",
    color: "#b58966",
  },
  curious: { title: "Curious About How I Work?", color: "#a48c66" },
};

export const modalColor = (color: string) =>
  `color-mix(in srgb, ${color} 60%, #fff)`;
