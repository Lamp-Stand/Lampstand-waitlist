import Button from "./ui/Button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-white/95 flex items-center justify-between px-14 py-2">
      <img src="/logo.svg" alt="Lampstand Logo" />
      <ul className="flex items-center gap-10 cursor-pointer">
        <li>About</li>
        <li>How it Works</li>
        <li>Paths</li>
        <li>Why it Matters</li>
      </ul>
      <Button title="Join the waitlist" className="px-8 py-2.5" />
    </nav>
  );
};

export default Navbar;
