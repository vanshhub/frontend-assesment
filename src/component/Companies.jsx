import "../style/companies.css";

import lenovo from "../assets/images/lenovo.png";
import amazon from "../assets/images/amazon.png";
import youtube from "../assets/images/youtube.png";
import slack from "../assets/images/slack.png";
import microsoft from "../assets/images/microsoft.png";

const Companies = () => {
  return (
    <section className="companies">
      <div className="companies-container">

        {/* LEFT TEXT */}
        <div className="companies-text">
          <h3>
            Trusted by <span>17k+</span> world <br />
            largest business company.
          </h3>
        </div>

        {/* LOGOS */}
        <div className="companies-logos">
          <div className="logo-box">
            <img src={lenovo} alt="Lenovo" />
          </div>
          <div className="logo-box">
            <img src={amazon} alt="Amazon" />
          </div>
          <div className="logo-box">
            <img src={youtube} alt="YouTube" />
          </div>
          <div className="logo-box">
            <img src={slack} alt="Slack" />
          </div>
          <div className="logo-box">
            <img src={microsoft} alt="Microsoft" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Companies;
