import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      className="bg-primary text-white px-6 lg:px-20 py-10 lg:py-14"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex justify-center">
        <img src="foot.svg" alt="Lampstand logo" className="w-32 lg:w-auto" />
      </div>
      <div className="flex flex-col lg:flex-row justify-between border-b border-[#6B7280] pt-10 lg:pt-30 pb-8 lg:pb-15 gap-8 lg:gap-0">
        <p className="text-sm lg:text-base max-w-sm">
          Lampstand is a guided Bible study app built around one goal — helping
          you understand Scripture clearly, without the overwhelm. Each path
          takes seven days. Each session takes ten minutes. And every step is
          centered on revealing who God is, so you can trust Him more when life
          gets hard.
        </p>
        <div className="flex flex-col sm:flex-row gap-8 lg:gap-15 items-start">
          <ul className="flex flex-col gap-4 text-sm lg:text-base">
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              <a href="#about" className="block w-full h-full">
                About
              </a>
            </li>
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              <a href="#what" className="block w-full h-full">
                What Believers Say
              </a>
            </li>
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              <a href="#how-it-works" className="block w-full h-full">
                How it Works
              </a>
            </li>
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              <a href="#path" className="block w-full h-full">
                Paths
              </a>
            </li>
          </ul>
          <ul className="flex flex-col gap-4 text-sm lg:text-base">
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              <a href="#wait">Join the waitlist</a>
            </li>
            <li className="cursor-pointer transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              Contact Us
            </li>
          </ul>
          <div className="flex gap-5">
            <a
              href="https://www.tiktok.com/@lampstandapp?_r=1&_t=ZS-96DiXzWtqgZ"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="tiktok.svg"
                alt="TikTok"
                className="w-6 cursor-pointer transition-all duration-300 hover:scale-125 hover:-translate-y-1 opacity-80 hover:opacity-100"
              />
            </a>
            <a
              href="https://x.com/lampstandapp?s=21"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="x.svg"
                alt="Twitter"
                className="w-6 cursor-pointer transition-all duration-300 hover:scale-125 hover:-translate-y-1 opacity-80 hover:opacity-100"
              />
            </a>
            <a
              href="https://www.instagram.com/lampstandapp?igsh=OW1paWI5NWVoOTht&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="ig.svg"
                alt="Instagram"
                className="w-6 cursor-pointer transition-all duration-300 hover:scale-125 hover:-translate-y-1 opacity-80 hover:opacity-100"
              />
            </a>
            <a
              href="https://youtube.com/@lampstand4u?si=1NSYFP_lUBnvQQen"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="youtube.svg"
                alt="YouTube"
                className="w-6 cursor-pointer transition-all duration-300 hover:scale-125 hover:-translate-y-1 opacity-80 hover:opacity-100"
              />
            </a>
          </div>
        </div>
      </div>
      <p className="text-center pt-5 text-sm lg:text-base">
        Lampstand© 2026. All Right Reserved
      </p>
    </motion.footer>
  );
};

export default Footer;
