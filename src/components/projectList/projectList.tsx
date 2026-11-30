import ModalEntry from "../modalEntry/modalEntry";
import { projects } from "../../data/projects";
import "./projectList.css";

const ProjectList = () => {
  return (
    <ul className="project-list">
      {projects.map(
        ({ id, name, note, image, imageAlt, description, highlights, tech, links }) => (
          <ModalEntry
            key={id}
            aside={<img className="project-list-image" src={image} alt={imageAlt} />}
          >
            <h3>{name}</h3>
            {note && <p className="project-list-note">{note}</p>}
            <p>{description}</p>
            {highlights.length > 0 && (
              <ul>
                {highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
            {links.length > 0 && (
              <p className="project-list-links">
                {links.map(({ label, href }) =>
                  href ? (
                    <a key={label} href={href} target="_blank" rel="noreferrer">
                      {label}
                    </a>
                  ) : (
                    <span key={label}>{label}</span>
                  ),
                )}
              </p>
            )}
            {tech.length > 0 && (
              <ul className="project-list-tech">
                {tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </ModalEntry>
        ),
      )}
    </ul>
  );
};

export default ProjectList;
