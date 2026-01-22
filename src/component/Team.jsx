import "../style/team.css";
import useFadeUp from "../Hooks/useFadeUp";
import devon from "../assets/images/devon.png";
import kristin from "../assets/images/kristin.png";
import jacob from "../assets/images/jacob.png";
import esther from "../assets/images/esther.png";

const Team = () => {
    const heroRef = useFadeUp();
    return (
        <section className="team fade-up" ref={heroRef}>
            <div className="team-container">

                {/* HEADER */}
                <div className="team-header">
                    <h2>Say hello to our team members</h2>
                    <p>
                        Present sagittis eros in convallis rutrum. Donec auctor nibh justo.
                        Vestibulum tincidunt, libero sit amet vestibulum euismod.
                    </p>
                </div>

                {/* MEMBERS */}
                <div className="team-list">

                    <div className="team-card green">
                        <div className="img-bg">
                            <img src={devon} alt="Devon Lane" />
                        </div>
                        <h3>Devon Lane</h3>
                        <span>CEO & Founder of Golio</span>
                    </div>

                    <div className="team-card purple">
                        <div className="img-bg">
                            <img src={kristin} alt="Kristin Watson" />
                        </div>
                        <h3>Kristin Watson</h3>
                        <span>UI Designer</span>
                    </div>

                    <div className="team-card yellow">
                        <div className="img-bg">
                            <img src={jacob} alt="Jacob Jones" />
                        </div>
                        <h3>Jacob Jones</h3>
                        <span>Product Designer</span>
                    </div>

                    <div className="team-card blue">
                        <div className="img-bg">
                            <img src={esther} alt="Esther Howard" />
                        </div>
                        <h3>Esther Howard</h3>
                        <span>Front-end Developer</span>
                    </div>

                </div>


                {/* CONTROLS */}
                <div className="team-controls">
                    <button className="team-btn">←</button>
                    <button className="team-btn">→</button>
                </div>

            </div>
        </section>
    );
};

export default Team;
