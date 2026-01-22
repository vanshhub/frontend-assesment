import "../style/footer.css";
import useFadeUp from "../Hooks/useFadeUp";
import logo from "../assets/images/logo.png";
import facebook from "../assets/images/facebook.png";
import linkedin from "../assets/images/linkedin.png";
import twitter from "../assets/images/twiteer.png";
import instagram from "../assets/images/instagram.png";


const Footer = () => {
    const heroRef = useFadeUp(); 
    return (
        <footer className="footer fade-up" ref={heroRef}>
            <div className="footer-container">

                {/* LEFT */}
                <div className="footer-brand">
                    <div className="brand">
                        <img src={logo} alt="Golio" />
                        <h3>Golio</h3>
                    </div>

                    <p>
                        We build readymade websites, mobile applications, and elaborate
                        online business services.
                    </p>

                    <div className="mode-toggle">
                        <span>Light Mode</span>
                        <div className="toggle">
                            <div className="toggle-circle"></div>
                        </div>
                        <span>Dark Mode</span>
                    </div>
                </div>

                {/* QUICK LINKS */}
                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <a className="active" href="#">Portfolio</a>
                    <a href="#">About</a>
                    <a href="#">Services</a>
                    <a href="#">Pricing Plans</a>
                    <a href="#">Contact</a>
                </div>

                {/* SERVICES */}
                <div className="footer-links">
                    <h4>Services</h4>
                    <a href="#">UI/UX Design</a>
                    <a href="#">Branding</a>
                    <a href="#">Illustration</a>
                    <a href="#">Design Concept</a>
                    <a href="#">App Design</a>
                </div>

                {/* PRODUCT */}
                <div className="footer-links">
                    <h4>Product</h4>
                    <a href="#">Figma</a>
                    <a href="#">Adobe</a>
                    <a href="#">Dribbble</a>
                    <a href="#">Behance</a>
                    <a href="#">Themeforest</a>
                </div>

                {/* SOCIAL */}
                <div className="footer-social">
                    <a href="#" aria-label="Facebook">
                        <img src={facebook} alt="Facebook" />
                    </a>

                    <a href="#" aria-label="LinkedIn">
                        <img src={linkedin} alt="LinkedIn" />
                    </a>

                    <a href="#" aria-label="Twitter">
                        <img src={twitter} alt="Twitter" />
                    </a>

                    <a href="#" aria-label="Instagram">
                        <img src={instagram} alt="Instagram" />
                    </a>
                </div>


            </div>

            {/* BOTTOM */}
            <div className="footer-bottom">
                © 2021 - Golio UI Kit
            </div>
        </footer>
    );
};

export default Footer;
