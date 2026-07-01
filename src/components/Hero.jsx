import { motion } from "framer-motion";
import Button from "./ui/Button";
import Input from "./ui/Input";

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

const Hero = ({ email, setEmail }) => {
  const handleScrollToWait = () => {
    document.getElementById("wait")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#F9FAFB]">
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
            Clarity for every <br /> believer who wants to <br /> go deeper.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={1}
            className="text-accent text-sm md:text-base"
          >
            Lampstand guides you through structured 7-day Scripture paths —
            calm,
            <br />
            clear, and centered on the character of God
          </motion.p>
          <motion.div
            variants={fadeUp}
            custom={2}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-2 py-3 sm:py-2 w-full sm:w-80 bg-white text-black"
            />
            <Button
              title="Join the waitlist"
              onClick={handleScrollToWait}
              className="px-8 py-3 sm:py-2.5 w-full sm:w-auto"
            />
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
            alt="phone icon"
            className="w-48 md:w-64 lg:w-auto"
          />
        </motion.div>
      </div>

      {/* Mobile */}
      <div className="md:hidden w-full pt-15">
        <div className="bg-[#F9FAFB] flex flex-col items-center justify-center px-6 py-14 gap-10">
          <motion.div
            className="flex"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="space-y-4 w-full text-left">
              <h2 className="text-[25px] font-semibold text-primary leading-tight">
                Clarity for every believer who wants to go deeper.
              </h2>
              <p className="text-accent text-sm">
                Lampstand guides you through structured 7-day Scripture paths —
                calm, clear, and centered on the character of God
              </p>
            </div>
            <motion.div
              className="flex justify-end"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            >
              <img src="/phone.svg" alt="phone icon" className="w-65" />
            </motion.div>
          </motion.div>
          <motion.div
            className="flex flex-row gap-2 w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          >
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-2 py-2 w-50 bg-white text-black"
            />
            <Button
              title="Join waitlist"
              onClick={handleScrollToWait}
              className="px-6 py-2 w-full text-[12px]"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
