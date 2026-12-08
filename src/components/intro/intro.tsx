import SocialLinks from "../socialLinks/socialLinks";
import personalImage from "../../assets/images/personalImage.jpg";
import "./intro.css";

const Intro = () => {
  return (
    <section className="intro">
      <div className="intro-profile">
        <img
          className="intro-photo fade-in"
          src={personalImage}
          alt="Lance Balstad sitting at an outdoor café table"
        />
        <SocialLinks />
      </div>
      <div className="intro-text">
        <h2 className="intro-title fade-in">Software Engineer</h2>
        <p className="fade-in">
          I'm a full-stack software engineer at RDO Equipment Co., where I work 
          closely with internal teams to build solutions that streamline their 
          processes and improve efficiency. I also contribute to modernizing the 
          company's legacy CRM platform through architecture improvements, automation, 
          and API integrations.
        </p>
        <p className="fade-in">
          After hours, I keep building for fun. That's how I ended up writing a
          program that makes a fresh crossword every morning, and how a dog
          breeder is about to trade a stack of paper contracts for a website.
          When I'm not looking at a computer screen, you can find me out on a 
          run, playing a terrible round of golf, or traveling  with my wife 
          where our last adventure took us hiking around  Iceland.
        </p>
      </div>
    </section>
  );
};

export default Intro;
