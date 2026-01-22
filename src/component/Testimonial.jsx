import "../style/testimonial.css";
import clientImg from "../assets/images/client.jpg";
import useFadeUp from "../Hooks/useFadeUp";

const Testimonial = () => {
  const heroRef = useFadeUp();
  return (
    <section className="testimonial fade-up" ref={heroRef}>
      <div className="testimonial-container">

        {/* LEFT CONTENT */}
        <div className="testimonial-left">
          <h2>
            What our client says <br />
            about our services.
          </h2>

          <div className="testimonial-box">
            <div className="line"></div>

            <p>
              “This guy is true professional and very experienced in migration
              and server configuration. He was able to complete my order in
              time and as per agreed scope. Highly recommend!”
            </p>

            <div className="quotes">”</div>
          </div>

          <div className="testimonial-controls">
            <button className="arrow-btn">←</button>
            <button className="arrow-btn">→</button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="testimonial-right">
          <img src={clientImg} alt="Happy Client" />
        </div>

      </div>
    </section>
  );
};

export default Testimonial;
