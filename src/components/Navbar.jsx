import { useState } from "react";
import { motion } from "framer-motion";
import Button from "./ui/Button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      className="fixed top-0 left-0 z-50 w-full bg-white/95 backdrop-blur-sm flex items-center justify-between px-6 md:px-14 py-4 md:py-2 shadow-sm"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <img src="/logo.svg" alt="Lampstand Logo" className="h-6 md:h-8" />

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-10 font-medium text-secondary">
        <li className="text-black cursor-pointer transition-all duration-300 hover:text-primary hover:-translate-y-0.5">
          <a href="#about" className="block w-full h-full">
            About
          </a>
        </li>
        <li className="text-black cursor-pointer transition-all duration-300 hover:text-primary hover:-translate-y-0.5">
          <a href="#how-it-works" className="block w-full h-full">
            How it Works
          </a>
        </li>
        <li className="text-black cursor-pointer transition-all duration-300 hover:text-primary hover:-translate-y-0.5">
          <a href="#path" className="block w-full h-full">
            Paths
          </a>
        </li>
        <li className="text-black cursor-pointer transition-all duration-300 hover:text-primary hover:-translate-y-0.5">
          <a href="#matters" className="block w-full h-full">
            Why it Matters
          </a>
        </li>
      </ul>

      <div className="hidden md:block">
        <a href="https://github.com/xynydomega/lampstandapp/releases/download/v1.0.2/LampStand-1.0.2.apk">
          <Button title="Get Started" className="px-8 py-2.5" />
        </a>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden text-primary"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl flex flex-col py-6 px-6 gap-6 md:hidden transition-all border-t border-gray-100">
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium text-black hover:text-primary transition-colors"
          >
            About
          </a>
          <a
            href="#how-it-works"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium text-black hover:text-primary transition-colors"
          >
            How it Works
          </a>
          <a
            href="#path"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium text-black hover:text-primary transition-colors"
          >
            Paths
          </a>
          <a
            href="#matters"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium text-black hover:text-primary transition-colors"
          >
            Why it Matters
          </a>
          <a href="https://github.com/xynydomega/lampstandapp/releases/download/v1.0.2/LampStand-1.0.2.apk" onClick={() => setIsOpen(false)}>
            <Button
              title="Get Started"
              className="w-full py-3 mt-2"
            />
          </a>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
