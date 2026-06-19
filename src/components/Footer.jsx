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
            <li>About</li>
            <li>How it Works</li>
            <li>Paths</li>
            <li>Why it Matters</li>
          </ul>
          <ul className="flex flex-col gap-4">
            <li>Join the waitlist</li>
            <li>Contact Us</li>
          </ul>
          <div className="flex gap-5">
            <img src="facebook.svg" alt="Facebook" className="w-6" />
            <img src="x.svg" alt="Twitter" className="w-6" />
            <img src="ig.svg" alt="Instagram" className="w-6" />
          </div>
        </div>
      </div>
      <p className="text-center pt-5">Lampstand© 2026. All Right Reserved</p>
    </footer>
  );
};

export default Footer;
