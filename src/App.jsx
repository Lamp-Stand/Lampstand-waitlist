import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import What from "./components/What";
import Problems from "./components/Problems";
import HowitWorks from "./components/HowitWorks";
import Wait from "./components/Wait";
import Matters from "./components/Matters";
import Path from "./components/Path";
import SplashScreen from "./components/SplashScreen";
import Support from "./components/Support";

const App = ({ prerender = false }) => {
  const [loading, setLoading] = useState(true);
  const [waitlistEmail, setWaitlistEmail] = useState("");

  useEffect(() => {
    // Show splash for 2.2s then fade it out
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  const content = (
    <>
      <Navbar />
      <Hero email={waitlistEmail} setEmail={setWaitlistEmail} />
      <What />
      <Problems />
      <HowitWorks />
      <Path />
      <Support />
      <Matters />
      <Wait email={waitlistEmail} setEmail={setWaitlistEmail} />
      <Footer />
    </>
  );

  if (prerender) {
    return <main>{content}</main>;
  }

  return (
    <>
      <AnimatePresence>
        {loading && <SplashScreen key="splash" />}
      </AnimatePresence>

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {content}
      </motion.main>
    </>
  );
};

export default App;
 