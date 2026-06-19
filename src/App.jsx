import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import What from "./components/What";
import Problems from "./components/Problems";
import HowitWorks from "./components/HowitWorks";
import Wait from "./components/Wait";
import Matters from "./components/Matters";
import Path from "./components/Path";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <What />
      <Problems />
      <HowitWorks />
      <Path />
      <Matters />
      <Wait />
      <Footer />
    </div>
  );
};

export default App;
