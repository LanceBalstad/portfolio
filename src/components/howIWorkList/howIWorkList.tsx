import ModalEntry from "../modalEntry/modalEntry";
import { workAreas } from "../../data/howIWork";
import "./howIWorkList.css";

const HowIWorkList = () => {
  return (
    <ul className="how-i-work-list">
      {workAreas.map(({ area, title, paragraphs, code, links }) => (
        <ModalEntry key={area} aside={area} links={links}>
          <h3>{title}</h3>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {code && (
            <pre className="how-i-work-list-code">
              <code>
                {code.split("\n").map((line, index) => (
                  <span
                    key={index}
                    className={
                      line.trimStart().startsWith("//")
                        ? "how-i-work-list-comment"
                        : undefined
                    }
                  >
                    {line}
                    {"\n"}
                  </span>
                ))}
              </code>
            </pre>
          )}
        </ModalEntry>
      ))}
    </ul>
  );
};

export default HowIWorkList;
