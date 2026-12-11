import {useState} from "react";
import {useTheme, useScrollProgress, useCardSpotlight} from "./hooks.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ChatWidget from "./components/ChatWidget.jsx";
import Hero from "./containers/Hero.jsx";
import Metrics from "./containers/Metrics.jsx";
import About from "./containers/About.jsx";
import Skills from "./containers/Skills.jsx";
import Experience from "./containers/Experience.jsx";
import Projects from "./containers/Projects.jsx";
import Publications from "./containers/Publications.jsx";
import Education from "./containers/Education.jsx";
import Leadership from "./containers/Leadership.jsx";
import Contact from "./containers/Contact.jsx";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [chatOpen, setChatOpen] = useState(false);
  const openChat = () => setChatOpen(true);
  useScrollProgress();
  useCardSpotlight();

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero onOpenChat={openChat} />
        <Metrics />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Publications />
        <Education />
        <Leadership />
        <Contact onOpenChat={openChat} />
      </main>
      <Footer />
      <ChatWidget open={chatOpen} setOpen={setChatOpen} />
    </>
  );
}
