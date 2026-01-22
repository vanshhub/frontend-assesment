import "../style/cta.css";
import ctaImg from "../assets/images/cta-illustration.png";

const CTA = () => {
  return (
    <section className="cta">
      <div className="cta-container">

        {/* LEFT IMAGE */}
        <div className="cta-left">
          <img src={ctaImg} alt="CTA Illustration" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="cta-right">
          <h2>
            Have a project idea! <br />
            Let’s work together.
          </h2>

          <p>
            Leading digital agency with solid design and development expertise.
            We build readymade websites, mobile applications, and elaborate
            online business services.
          </p>

          <button className="btn-primary cta-btn">
            Let’s Work Together →
          </button>
        </div>

      </div>
    </section>
  );
};

export default CTA;
