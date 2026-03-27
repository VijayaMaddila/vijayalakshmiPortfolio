import "./Home.css";
import Hero     from "./Hero";
import About    from "./About";
import Skills   from "./Skills";
import Projects from "./Projects";
import Contact  from "./Contact";
import Footer   from "./Footer";

function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}

export default Home;
