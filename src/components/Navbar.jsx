import Button from "./ui/Button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-white/95 flex items-center justify-between px-14 py-2">
      <img src="/logo.svg" alt="Lampstand Logo" />
      <ul className="flex items-center gap-10 font-medium text-secondary">
        <li className="text-black cursor-pointer transition-all duration-300 hover:text-primary hover:-translate-y-0.5">
          <a href="#about" className="block w-full h-full">About</a>
        </li>
        <li className="text-black cursor-pointer transition-all duration-300 hover:text-primary hover:-translate-y-0.5">
          <a href="#how-it-works" className="block w-full h-full">How it Works</a>
        </li>
        <li className="text-black cursor-pointer transition-all duration-300 hover:text-primary hover:-translate-y-0.5">
          <a href="#path" className="block w-full h-full">Paths</a>
        </li>
        <li className="text-black cursor-pointer transition-all duration-300 hover:text-primary hover:-translate-y-0.5">
          <a href="#matters" className="block w-full h-full">Why it Matters</a>
        </li>
      </ul>
      <Button title="Join the waitlist" className="px-8 py-2.5" />
    </nav>
  );
};

export default Navbar;
