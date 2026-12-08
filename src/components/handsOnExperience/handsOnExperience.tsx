import Card from "../card/card";
import { cards } from "../../data/cards";
import type { CardId } from "../../data/cards";
import { jobs } from "../../data/experience";
import { getProject } from "../../data/projects";
import "./handsOnExperience.css";

type HandsOnExperienceProps = {
  openCardId: CardId | null;
  onOpenCard: (id: CardId, element: HTMLElement) => void;
};

const projectCards: { id: CardId; projectId: string; summary: string }[] = [
  {
    id: "project1",
    projectId: "morningMini",
    summary:
      "A daily crossword played by 100+ users, with every puzzle generated autonomously by a Rust/WebAssembly engine, AI-written clues, and cloud automation.",
  },
  {
    id: "project2",
    projectId: "glacialRetrievers",
    summary:
      "A live website for a retriever kennel, where customers book boarding and training and the owner runs the business from an admin dashboard.",
  },
];

const HandsOnExperience = ({ openCardId, onOpenCard }: HandsOnExperienceProps) => {
  return (
    <section className="hands-on fade-in">
      <Card
        title={cards.experience.title}
        color={cards.experience.color}
        className="hands-on-experience fade-in"
        linkLabel="View More"
        isOpen={openCardId === "experience"}
        onClick={(event) => onOpenCard("experience", event.currentTarget)}
      >
        {jobs.map(({ role, company, dates, location }) => (
          <span key={`${role}-${company}`}>
            <span>
              {role} | {company}
            </span>
            <span>{dates}</span>
            <span>{location}</span>
          </span>
        ))}
      </Card>
      {projectCards.map(({ id, projectId, summary }) => {
        const { image, imageAlt } = getProject(projectId);
        return (
          <Card
            key={id}
            title={cards[id].title}
            color={cards[id].color}
            className={`hands-on-${id} fade-in`}
            linkLabel="View More"
            isOpen={openCardId === id}
            onClick={(event) => onOpenCard(id, event.currentTarget)}
          >
            <img className="hands-on-image" src={image} alt={imageAlt} />
            <span>{summary}</span>
          </Card>
        );
      })}
    </section>
  );
};

export default HandsOnExperience;
