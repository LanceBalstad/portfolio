export type CardId =
  | "experience"
  | "project1"
  | "project2"
  | "education"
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
  education: { title: "Education", color: "#d3d5d2" },
  curious: { title: "Curious About How I Work?", color: "#a48c66" },
};
