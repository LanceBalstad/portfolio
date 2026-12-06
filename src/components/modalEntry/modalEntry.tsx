import type { ReactNode } from "react";
import type { EntryLink } from "../../data/links";
import "./modalEntry.css";

type ModalEntryProps = {
  aside: ReactNode;
  links?: EntryLink[];
  tech?: string[];
  children: ReactNode;
};

const ModalEntry = ({
  aside,
  links = [],
  tech = [],
  children,
}: ModalEntryProps) => {
  return (
    <li className="modal-entry">
      <div className="modal-entry-aside">{aside}</div>
      <div className="modal-entry-main">
        {children}
        {links.length > 0 && (
          <p className="modal-entry-links">
            {links.map(({ label, href, onClick }) =>
              href ? (
                <a key={label} href={href} target="_blank" rel="noreferrer">
                  {label}
                </a>
              ) : onClick ? (
                <button key={label} type="button" onClick={onClick}>
                  {label}
                </button>
              ) : (
                <span key={label}>{label}</span>
              ),
            )}
          </p>
        )}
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
