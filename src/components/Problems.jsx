import { motion } from "framer-motion";

const Problems = () => {
  return (
    <div className="flex flex-col-reverse lg:flex-row items-start px-6 lg:px-20 py-10 lg:py-14 gap-10 lg:gap-20">
      <motion.div
        className="space-y-6 w-full lg:w-auto"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h4 className="text-[#52525B] text-[16px] lg:text-[20px]">
          THE PROBLEM
        </h4>
        <h5 className="text-[24px] lg:text-[32px] font-semibold text-primary leading-tight">
          Many Christians want to go deeper, <br className="hidden md:block" />{" "}
          but don't know where to start.
        </h5>
        <div className="space-y-6 font-manrope text-tetiary text-sm lg:text-base">
          <p>
            Most Bible study resources tend to lean to one extreme or another.
            Some <br className="hidden md:block" /> inspire you for the moment
            but leave little room for deeper understanding.
            <br className="hidden md:block" /> Others offer rich theological
            insight but can feel overwhelming when you're{" "}
            <br className="hidden md:block" /> simply trying to grow in your
            faith.
          </p>
          <p>
            And while sermons can be powerful, they're often experiences you
            listen to <br className="hidden md:block" /> rather than journeys
            you actively participate in.
          </p>
          <p>
            The result? Many believers read Scripture regularly yet still
            struggle to <br className="hidden md:block" /> understand how it
            fits together, what it reveals about God, and how it applies
            <br className="hidden md:block" /> when life gets difficult.
          </p>
          <p>
            There's a gap between reading Scripture and truly understanding it.
            <br className="hidden md:block" />
            Lampstand was built to bridge that gap.
          </p>
        </div>
      </motion.div>
      <motion.div
        className="flex justify-center w-full lg:w-auto pl-40"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
      >
        <img
          src="/prob.svg"
          alt="Image"
          className="w-full max-w-xs lg:max-w-none"
        />
      </motion.div>
    </div>
  );
};

export default Problems;
