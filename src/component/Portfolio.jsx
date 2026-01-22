import "../style/portfolio.css";

import project1 from "../assets/images/project1.png";
import project2 from "../assets/images/project2.png";
import project3 from "../assets/images/project3.png";

const Portfolio = () => {
  return (
    <section className="portfolio">
      <div className="portfolio-container">

        {/* HEADING */}
        <div className="portfolio-header">
          <h2>Selected projects</h2>
          <p>
            Cras imperdiet est eget nulla fringilla, sit amet volutpat sem
            tristique. Pellentesque quis augue ac mauris posuere vehicula.
          </p>
        </div>

        {/* PROJECTS */}
        <div className="portfolio-list">

          <div className="portfolio-item">
            <img src={project1} alt="E-tutor LMS" />
            <h3>E-tutor - education & online LMS</h3>
            <a href="#">View Case Study →</a>
          </div>

          <div className="portfolio-item">
            <img src={project2} alt="Pagoupon" />
            <h3>Pagoupon - Properties Agency Website</h3>
            <a href="#">View Case Study →</a>
          </div>

          <div className="portfolio-item">
            <img src={project3} alt="Find workspace" />
            <h3>Find workspace - Mobile app design</h3>
            <a href="#">View Case Study →</a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Portfolio;
