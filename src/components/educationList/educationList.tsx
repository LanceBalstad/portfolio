import ModalEntry from "../modalEntry/modalEntry";
import { degrees, school } from "../../data/education";
import "./educationList.css";

const EducationList = () => {
  return (
    <ul className="education-list">
      {degrees.map(({ degree, date, gpa }) => (
        <ModalEntry key={degree} aside={date}>
          <h3>{degree}</h3>
          <p>
            {school.name} · {school.program}
          </p>
          <p>GPA: {gpa}</p>
        </ModalEntry>
      ))}
    </ul>
  );
};

export default EducationList;
