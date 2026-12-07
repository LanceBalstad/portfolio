import SocialLinks from "../socialLinks/socialLinks";
import "./intro.css";

const Intro = () => {
  return (
    <section className="intro">
      <div className="intro-profile">
        <div className="intro-photo fade-in" />
        <SocialLinks />
      </div>
      <div className="intro-text">
        <h2 className="intro-title fade-in">Software Engineer</h2>
        <p className="fade-in">
          Hi, I'm Lance. I'm a full-stack engineer who likes working close to
          the end user, turning what they need into tools that feel simple on
          the surface and stay clean and scalable underneath.
        </p>
        <p className="fade-in">
          At RDO Equipment Co., I work closely with internal teams to replace
          slow, manual processes with tools that do the work for them. I'm also
          helping modernize our legacy CRM platform, from refactoring its
          architecture to API integrations and infrastructure.
        </p>
        <p className="fade-in">
          After hours, I keep building for fun. That's how I ended up writing a
          program that makes a fresh crossword every morning, and how a dog
          breeder is about to trade a stack of paper contracts for a website.
          When I'm not looking at a computer screen, you can find me out on a 
          run, playing terrible golf with friends, or traveling  with my wife 
          where our last adventure took us hiking around  Iceland.
        </p>
      </div>
    </section>
  );
};

export default Intro;
