import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatIsAnemia from './components/WhatIsAnemia';
import Symptoms from './components/Symptoms';
import Nutrition from './components/Nutrition';
import Prevention from './components/Prevention';
import EmotionalSpace from './components/EmotionalSpace';
import EducativeArea from './components/EducativeArea';
import Quiz from './components/Quiz';
import PrenatalCalendar from './components/PrenatalCalendar';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      setDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDark = () => {
    setDark((d) => {
      const next = !d;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar dark={dark} toggleDark={toggleDark} />
      <main>
        <Hero />
        <WhatIsAnemia />
        <Symptoms />
        <Nutrition />
        <Prevention />
        <EmotionalSpace />
        <EducativeArea />
        <Quiz />
        <PrenatalCalendar />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
