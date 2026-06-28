import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// Splits text into individually animated character spans
const TypewriterText = ({ text, className, delay = 0, speed = 0.03 }) => {
  const characters = Array.from(text);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: speed,
        delayChildren: delay,
      },
    },
  };

  const charVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0 } },
  };

  return (
    <motion.span
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {characters.map((char, i) => (
        <motion.span key={i} variants={charVariants}>
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
};

const Matters = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const heading = "Why it Matters..";
  const body =
    "When life gets hard, what holds you steady is not what you've read — it's what you've understood.";

  return (
    <div id="matters" className=" bg-[#F9FAFB] px-6 lg:px-20 py-10 lg:py-14" ref={ref}>
      <motion.div
        className="bg-primary flex flex-col items-center justify-center rounded-2xl text-white h-auto py-12 lg:py-0 lg:h-78.25 px-6 lg:px-0"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Typewriter heading */}
        <h3 className="text-[40px] lg:text-[63px] font-semibold text-center leading-tight">
          {isInView && (
            <TypewriterText
              text={heading}
              delay={0.3}
              speed={0.06}
            />
          )}
        </h3>

        {/* Typewriter body — starts after heading finishes */}
        <p className="text-[16px] lg:text-[20px] font-medium text-center mt-4 lg:mt-3 max-w-2xl">
          {isInView && (
            <TypewriterText
              text={body}
              delay={0.3 + heading.length * 0.06 + 0.2}
              speed={0.025}
            />
          )}
        </p>
      </motion.div>
    </div>
  );
};

export default Matters;
