import type { ReactNode } from "react";
import "./modalEntry.css";

type ModalEntryProps = {
  aside: ReactNode;
  tech?: string[];
  children: ReactNode;
};

const ModalEntry = ({ aside, tech = [], children }: ModalEntryProps) => {
  return (
    <li className="modal-entry">
      <div className="modal-entry-aside">{aside}</div>
      <div className="modal-entry-main">
        {children}
        {tech.length > 0 && (
          <ul className="modal-entry-tech">
            {tech.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
};

export default ModalEntry;
