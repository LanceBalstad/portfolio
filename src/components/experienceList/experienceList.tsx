import ModalEntry from "../modalEntry/modalEntry";
import { jobs } from "../../data/experience";
import "./experienceList.css";

const ExperienceList = () => {
  return (
    <ul className="experience-list">
      {jobs.map(({ role, company, location, dates, highlights, tech }) => (
        <ModalEntry key={`${role}-${company}`} aside={dates} tech={tech}>
          <h3>
            {role} · {company}
          </h3>
          <p className="experience-list-location">{location}</p>
          <ul>
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </ModalEntry>
      ))}
    </ul>
  );
};

export default ExperienceList;
