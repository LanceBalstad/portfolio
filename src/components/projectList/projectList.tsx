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
            links={links}
            tech={tech}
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
          </ModalEntry>
        ),
      )}
    </ul>
  );
};

export default ProjectList;
