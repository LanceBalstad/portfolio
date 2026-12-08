import { useRef, useState } from "react";
import type { ReactNode } from "react";
import "./home.css";
import Header from "../components/header/header";
import Intro from "../components/intro/intro";
import HandsOnExperience from "../components/handsOnExperience/handsOnExperience";
import PersonalInformation from "../components/personalInformation/personalInformation";
import Footer from "../components/footer/footer";
import FallingLeaves from "../components/fallingLeaves/fallingLeaves";
import { dropLeaves } from "../components/fallingLeaves/leafStore";
import TreeBanner from "../components/treeBanner/treeBanner";
import CardModal from "../components/cardModal/cardModal";
import { morphCard } from "../components/cardModal/cardMorph";
import ExperienceList from "../components/experienceList/experienceList";
import ProjectList from "../components/projectList/projectList";
import HowIWorkList from "../components/howIWorkList/howIWorkList";
import { cards } from "../data/cards";
import type { CardId } from "../data/cards";

const modalContent: Record<CardId, ReactNode> = {
  experience: <ExperienceList />,
  project1: <ProjectList />,
  project2: <ProjectList />,
  curious: <HowIWorkList />,
};

const Home = () => {
  const [openCardId, setOpenCardId] = useState<CardId | null>(null);
  const openCardElement = useRef<HTMLElement | null>(null);
  const openCard = openCardId ? cards[openCardId] : null;

  const handleOpenCard = (id: CardId, element: HTMLElement) => {
    openCardElement.current = element;
    morphCard(element, cards[id].color, "open", () => setOpenCardId(id));
  };

  const handleCloseCard = () => {
    if (!openCard) return;
    morphCard(openCardElement.current, openCard.color, "close", () =>
      setOpenCardId(null),
    );
  };

  return (
    <div className="home-body">
      <Header />
      <TreeBanner onShake={() => dropLeaves(5 + Math.floor(Math.random() * 6))} />
      <div className="home-content">
        <FallingLeaves />
        <Intro />
        <HandsOnExperience openCardId={openCardId} onOpenCard={handleOpenCard} />
        <PersonalInformation openCardId={openCardId} onOpenCard={handleOpenCard} />
        <Footer />
      </div>
      <CardModal
        open={openCard !== null}
        title={openCard ? (openCard.modalTitle ?? openCard.title) : ""}
        color={openCard?.color ?? "transparent"}
        onClose={handleCloseCard}
      >
        {openCardId && modalContent[openCardId]}
      </CardModal>
    </div>
  );
};

export default Home;
