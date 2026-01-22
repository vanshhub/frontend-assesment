import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import Features from "./component/Features";
import Portfolio from "./component/Portfolio";
import Testimonial from "./component/Testimonial";
import Team from "./component/Team";
import Companies from "./component/Companies";
import CTA from "./component/CTA";
import Footer from "./component/Footer";


function App() {
  return (
    <>
      <Navbar></Navbar>
      <Hero />
      <Features />
      <Portfolio />
      <Testimonial />
      <Team />
      <Companies />
      <CTA />
      <Footer />
    </>
  );
}

export default App;
