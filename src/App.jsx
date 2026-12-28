import Nav from "./components/Nav";
import {
  About, Experience, Services, Testimonials, Contact,
} from "./components/Sections";

export default function App() {
  return (
    <>
      <Nav />
      <main id="top">
        <About />
        <Experience />
        <Services />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
