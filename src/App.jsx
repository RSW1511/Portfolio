import {useState} from "react";
import {useTheme} from "./hooks.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ChatWidget from "./components/ChatWidget.jsx";
import Hero from "./containers/Hero.jsx";
import Projects from "./containers/Projects.jsx";
import Experience from "./containers/Experience.jsx";
import Publications from "./containers/Publications.jsx";
import Skills from "./containers/Skills.jsx";
import Education from "./containers/Education.jsx";
import Leadership from "./containers/Leadership.jsx";
import Contact from "./containers/Contact.jsx";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [chatOpen, setChatOpen] = useState(false);
  const openChat = () => setChatOpen(true);

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero onOpenChat={openChat} />
        <Projects />
        <Experience />
        <Publications />
        <Skills />
        <Education />
        <Leadership />
        <Contact onOpenChat={openChat} />
      </main>
      <Footer />
      <ChatWidget open={chatOpen} setOpen={setChatOpen} />
    </>
  );
}
