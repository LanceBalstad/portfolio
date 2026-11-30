import Card from "../card/card";
import TechStack from "../techStack/techStack";
import { cards } from "../../data/cards";
import type { CardId } from "../../data/cards";
import { degrees, school } from "../../data/education";
import "./personalInformation.css";

type PersonalInformationProps = {
  onOpenCard: (id: CardId) => void;
};

const PersonalInformation = ({ onOpenCard }: PersonalInformationProps) => {
  return (
    <section className="personal-info">
      <div className="personal-info-education fade-in">
        <Card
          title={cards.education.title}
          color={cards.education.color}
          linkLabel="View More"
          className="personal-info-education-card"
          onClick={() => onOpenCard("education")}
        >
          <span>
            <span>{school.name}</span>
            <span>{school.program}</span>
          </span>
          {degrees.map(({ degree, date, gpa }) => (
            <span key={degree}>
              <span>{degree},</span>
              <span>{date}</span>
              <span>GPA: {gpa}</span>
            </span>
          ))}
        </Card>
      </div>
      <TechStack />
      <Card
        title={cards.curious.title}
        color={cards.curious.color}
        className="personal-info-curious fade-in"
        linkLabel="View How I Work"
        onClick={() => onOpenCard("curious")}
      >
        <span>
          Click here if you're interested in how I design front end code with
          Figma, complex backend code, and work with others with high
          communication on the day-to-day of a fast moving work day.
        </span>
      </Card>
    </section>
  );
};

export default PersonalInformation;
