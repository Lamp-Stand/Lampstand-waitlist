import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" },
  }),
};

const slideRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut", delay: 0.2 },
  },
};

const Hero = () => {
  return (
    <div className="bg-[#F9FAFB]" id="about">
      {/* Desktop */}
      <div className="hidden md:flex flex-col-reverse lg:flex-row items-center justify-center px-6 lg:px-14 py-14 lg:py-22 gap-10 lg:gap-30">
        <motion.div
          className="space-y-6 w-full lg:w-auto text-center lg:text-left"
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={fadeUp}
            custom={0}
            className="text-[36px] md:text-[48px] lg:text-[56px] font-semibold text-primary leading-tight lg:leading-15"
          >
            The guided Bible study <br /> app for every believer <br /> who
            wants to go <br />
            deeper.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={1}
            className="text-accent text-sm md:text-base"
          >
            Lampstand helps you understand the Bible, not just read it, through{" "}
            <br />
            short guided 7-day Scripture paths that reveal who God is.
          </motion.p>
          <motion.div
            variants={fadeUp}
            custom={2}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start"
          >
            <a
              href="/downloads/LampStand-1.0.4.apk.zip"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-black text-white px-4 py-2.5 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <svg
                className="w-7 h-7 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
              <div className="flex flex-col text-left leading-tight">
                <span className="text-[10px] uppercase tracking-wider text-neutral-300">
                  DOWNLOAD THE
                </span>
                <span className="text-base font-medium">Android APK</span>
              </div>
            </a>

            <a
              href="https://app.lampstandapp.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-black text-white px-4 py-2.5 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <svg
                className="w-7 h-7 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
              <div className="flex flex-col text-left leading-tight">
                <span className="text-[10px] uppercase tracking-wider text-neutral-300">
                  OPEN THE
                </span>
                <span className="text-base font-medium">Web App</span>
              </div>
            </a>
          </motion.div>
        </motion.div>
        <motion.div
          className="flex justify-center w-full lg:w-auto"
          initial="hidden"
          animate="visible"
          variants={slideRight}
        >
          <img
            src="/phone.svg"
            alt="Lampstand guided Bible study app open on a smartphone"
            className="w-48 md:w-64 lg:w-auto"
          />
        </motion.div>
      </div>

      {/* Mobile */}
      <div className="md:hidden w-full pt-15">
        <div className="bg-[#F9FAFB] flex flex-col items-start justify-center px-6 py-10 gap-5">
          <motion.div
            className="flex flex-row items-center justify-between gap-3 w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-[24px] font-semibold text-primary leading-tight text-left flex-1">
              The guided Bible study app for every believer who wants to go
              deeper.
            </h2>
            <img
              src="/phone.svg"
              alt="Lampstand guided Bible study app open on a smartphone"
              className="w-32 shrink-0"
            />
          </motion.div>

          <p className="text-accent text-sm leading-relaxed text-left">
            Lampstand helps you understand the Bible, not just read it, through
            short guided 7-day Scripture paths that reveal who God is.
          </p>

          <div className="grid grid-cols-2 gap-3 w-full">
            <a
              href="/downloads/LampStand-1.0.4.apk.zip"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-black text-white w-full px-4 py-3 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <svg
                className="w-7 h-7 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
              <div className="flex flex-col text-left leading-tight">
                <span className="text-[9px] uppercase tracking-wider text-neutral-300">
                  DOWNLOAD THE
                </span>
                <span className="text-sm font-medium">Android APK</span>
              </div>
            </a>

            <a
              href="https://app.lampstandapp.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-black text-white w-full px-4 py-3 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <svg
                className="w-6 h-6 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
              <div className="flex flex-col text-left leading-tight">
                <span className="text-[9px] uppercase tracking-wider text-neutral-300">
                  OPEN THE
                </span>
                <span className="text-sm font-medium">Web App</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
