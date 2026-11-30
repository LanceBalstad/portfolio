import type { ReactNode } from "react";
import "./modalEntry.css";

type ModalEntryProps = {
  aside: ReactNode;
  children: ReactNode;
};

const ModalEntry = ({ aside, children }: ModalEntryProps) => {
  return (
    <li className="modal-entry">
      <div className="modal-entry-aside">{aside}</div>
      <div className="modal-entry-main">{children}</div>
    </li>
  );
};

export default ModalEntry;
