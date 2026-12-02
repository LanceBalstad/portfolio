import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import TypeScriptIcon from "../../assets/icons/typeScriptIcon";
import ReactIcon from "../../assets/icons/reactIcon";
import RustIcon from "../../assets/icons/rustIcon";
import CSharpIcon from "../../assets/icons/cSharpIcon";
import DotNetIcon from "../../assets/icons/dotNetIcon";
import NodeJSIcon from "../../assets/icons/nodeJSIcon";
import PostgreSQLIcon from "../../assets/icons/postgreSQLIcon";
import SqlServerIcon from "../../assets/icons/sqlServerIcon";
import FirebaseIcon from "../../assets/icons/firebaseIcon";
import "./techStack.css";

const technologies: { label: string; icon: ReactNode }[] = [
  { label: "TypeScript", icon: <TypeScriptIcon /> },
  { label: "React", icon: <ReactIcon /> },
  { label: "Rust", icon: <RustIcon /> },
  { label: "C#", icon: <CSharpIcon /> },
  { label: ".NET", icon: <DotNetIcon /> },
  { label: "Node.js", icon: <NodeJSIcon /> },
  { label: "PostgreSQL", icon: <PostgreSQLIcon /> },
  { label: "SQL Server", icon: <SqlServerIcon /> },
  { label: "Firebase", icon: <FirebaseIcon /> },
];

const tooltipDuration = 2000;

const TechStack = () => {
  const [tappedLabel, setTappedLabel] = useState<string | null>(null);
  const hideTimeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(hideTimeoutRef.current), []);

  const showTooltip = (label: string) => {
    setTappedLabel(label);
    window.clearTimeout(hideTimeoutRef.current);
    hideTimeoutRef.current = window.setTimeout(
      () => setTappedLabel(null),
      tooltipDuration,
    );
  };

  return (
    <div className="tech-stack fade-in">
      <h2 className="tech-stack-title">Preferred Tech Stack</h2>
      <ul className="tech-stack-logos">
        {technologies.map(({ label, icon }, index) => (
          <li
            key={label}
            className="fade-in"
            style={{ "--fade-index": index } as CSSProperties}
          >
            <button
              type="button"
              className={
                tappedLabel === label
                  ? "tech-stack-logo tech-stack-logo-tapped"
                  : "tech-stack-logo"
              }
              aria-label={label}
              onClick={() => showTooltip(label)}
            >
              {icon}
              <span className="tech-stack-tooltip" aria-hidden="true">
                {label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TechStack;
