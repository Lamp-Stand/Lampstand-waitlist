import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const What = () => {
  return (
    <motion.div
      id="about"
      className="bg-primary text-white px-6 lg:px-20 py-10 lg:py-14"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
    >
      <h2 className="text-[40px] lg:text-[68px] font-semibold leading-tight lg:leading-normal">
        WHAT LAMPSTAND IS...
      </h2>
      <h3 className="font-semibold text-[20px] lg:text-[28px] pt-3 lg:pt-5">
        A clearer way to understand Scripture.
      </h3>
      <motion.div
        className="flex flex-col gap-6 lg:gap-8 pt-5 lg:pt-7"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
      >
        <span className="space-y-3">
          <p className="text-sm md:text-base">
            Lampstand is a guided Bible study app designed to help you move
            beyond reading and into understanding.
          </p>
          <p className="text-sm md:text-base">
            Each study path is carefully structured around a single theme and
            unfolds over seven days, helping you engage Scripture one step at a
            time.
          </p>
        </span>
        <span className="space-y-3">
          <p className="text-sm md:text-base">
            In just ten minutes a day, you'll explore biblical context, discover
            what a passage reveals about God's character, and reflect on what it
            means for your life.
          </p>
          <p className="text-sm md:text-base">
            Because when you understand who God is, trusting Him becomes easier
            when life gets hard.
          </p>
        </span>
      </motion.div>
    </motion.div>
  );
};

export default What;
