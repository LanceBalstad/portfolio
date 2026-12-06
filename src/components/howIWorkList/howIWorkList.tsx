import { useRef, useState } from "react";
import ModalEntry from "../modalEntry/modalEntry";
import SolverDemo from "../solverDemo/solverDemo";
import { workAreas } from "../../data/howIWork";
import "./howIWorkList.css";

const HowIWorkList = () => {
  const [showSolverDemo, setShowSolverDemo] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const switchView = (show: boolean) => {
    rootRef.current?.closest("dialog")?.scrollTo({ top: 0 });
    setShowSolverDemo(show);
  };

  return (
    <div ref={rootRef}>
      {showSolverDemo ? (
        <SolverDemo onBack={() => switchView(false)} />
      ) : (
        <ul className="how-i-work-list">
          {workAreas.map(
            ({ area, title, paragraphs, links, hasSolverDemo }) => (
              <ModalEntry
                key={area}
                aside={area}
                links={
                  hasSolverDemo
                    ? [
                        ...links,
                        {
                          label: "See how this works",
                          onClick: () => switchView(true),
                        },
                      ]
                    : links
                }
              >
                <h3>{title}</h3>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </ModalEntry>
            ),
          )}
        </ul>
      )}
    </div>
  );
};

export default HowIWorkList;
