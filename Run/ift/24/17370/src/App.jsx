import Navbar from "./component/Navbarr";
import Hero from "./component/Hero";
import About from "./component/About";
import Services from "./component/Services";
import Contact from "./component/Contacts";
import Footer from "./component/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />

      <h2 style={{ textAlign: "center" }}>Our Services</h2>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <Services title="Web Development" description="Building responsive websites" />
        <Services title="UI/UX Design" description="Designing user-friendly interfaces" />
        <Services title="SEO" description="Optimizing websites for search engines" />
      </div>

      <Contact />
      <Footer />
    </div>
  );
}

export default App;