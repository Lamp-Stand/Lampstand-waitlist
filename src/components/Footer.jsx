const Footer = () => {
  return (
    <footer className="bg-primary text-white px-20 py-14">
      <div className="flex justify-center">
        <img src="foot.svg" alt="footer icon" />
      </div>
      <div className="flex justify-between border-b border-[#6B7280] pt-30 pb-15">
        <p>
          Lampstand is a guided Bible study app built around <br /> one goal —
          helping you understand Scripture clearly, <br /> without the
          overwhelm. Each path takes seven days. <br /> Each session takes ten
          minutes. And every step is <br />
          centered on revealing who God is, so you can trust <br /> Him more
          when life gets hard.
        </p>
        <div className="flex gap-15 items-start ">
          <ul className="flex flex-col gap-4">
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              <a href="#about" className="block w-full h-full">About</a>
            </li>
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              <a href="#how-it-works" className="block w-full h-full">How it Works</a>
            </li>
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              <a href="#path" className="block w-full h-full">Paths</a>
            </li>
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              <a href="#matters" className="block w-full h-full">Why it Matters</a>
            </li>
          </ul>
          <ul className="flex flex-col gap-4">
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              Join the waitlist
            </li>
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              Contact Us
            </li>
          </ul>
          <div className="flex gap-5">
            <img
              src="facebook.svg"
              alt="Facebook"
              className="w-6 cursor-pointer transition-all duration-300 hover:scale-125 hover:-translate-y-1 opacity-80 hover:opacity-100"
            />
            <img
              src="x.svg"
              alt="Twitter"
              className="w-6 cursor-pointer transition-all duration-300 hover:scale-125 hover:-translate-y-1 opacity-80 hover:opacity-100"
            />
            <img
              src="ig.svg"
              alt="Instagram"
              className="w-6 cursor-pointer transition-all duration-300 hover:scale-125 hover:-translate-y-1 opacity-80 hover:opacity-100"
            />
          </div>
        </div>
      </div>
      <p className="text-center pt-5">Lampstand© 2026. All Right Reserved</p>
    </footer>
  );
};

export default Footer;
