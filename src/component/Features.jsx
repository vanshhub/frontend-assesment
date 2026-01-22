import "../style/features.css";
import useFadeUp from "../Hooks/useFadeUp";

// replace these with your local images
import mainIcon from "../assets/images/feature-main.png.png";
import icon1 from "../assets/images/UI-UX.png";
import icon2 from "../assets/images/mobile.png";
import icon3 from "../assets/images/frontend.png";

const Features = () => {
  const heroRef = useFadeUp();
  return (
    <section className="features fade-up" ref={heroRef}>
      <div className="features-container">

        {/* TOP CONTENT */}
        <div className="features-top">
          <div className="features-icon">
            <img src={mainIcon} alt="Feature Icon" />
          </div>

          <h2>
            Beautiful UI kit designed 
            to grow your business.
          </h2>

          <p>
            Bootstrap code with a well-organized Figma file to design
            & develop your next websites in minutes.
          </p>
        </div>

        {/* FEATURE CARDS */}
        <div className="features-cards">

          <div className="feature-card blue">
            <img src={icon1} alt="UI UX" />
            <h3>UI/UX Design</h3>
            <p>
              Etiam sed vulputate nisl, eu elementum arcu.
              Vivamus dignissim tortor in tellus dictum pellentesque.
            </p>
            <button className="learn-more blue">Learn More →</button>
          </div>

          <div className="feature-card pink">
            <img src={icon2} alt="Mobile App" />
            <h3>Mobile App Design</h3>
            <p>
              Etiam sed vulputate nisl, eu elementum arcu.
              Vivamus dignissim tortor in tellus dictum pellentesque.
            </p>
            <button className="learn-more pink">Learn More →</button>
          </div>

          <div className="feature-card gray">
            <img src={icon3} alt="Frontend" />
            <h3>Front-end Development</h3>
            <p>
              Etiam sed vulputate nisl, eu elementum arcu.
              Vivamus dignissim tortor in tellus dictum pellentesque.
            </p>
            <button className="learn-more dark">Learn More →</button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Features;
