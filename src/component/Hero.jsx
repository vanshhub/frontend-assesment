import useFadeUp from "../Hooks/useFadeUp";
import "../style/Hero.css";
import heroImg from "../assets/images/right-hero.jpg";

const Hero = () => {
  const heroRef = useFadeUp();
  return (
    <section className="hero fade-up" ref={heroRef}>
      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-left">
          <h1>
            The easiest way to <br />
            create your website.
          </h1>

          <p>
            Zakirsoft gives you everything you need to create your website in
            minutes. Bootstrap code with a well-organized Figma file to design
            & develop your next websites in minutes.
          </p>

          <ul className="hero-points">
            <li>✔ It’s Simple, Easy to Use</li>
            <li>✔ Well-organized Figma File</li>
            <li>✔ Available with React & Nuxt.js</li>
            <li>✔ Lifetime Access</li>
          </ul>

          <div className="hero-buttons">
            <button className="btn-primary">Get Started</button>
            <button className="btn-secondary">View Preview</button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-right">
          <img src={heroImg} alt="Hero Illustration" />
        </div>

      </div>
    </section>
  );
};

export default Hero;
