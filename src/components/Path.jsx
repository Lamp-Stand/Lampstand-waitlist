import { motion } from "framer-motion";

const Path = () => {
  return (
    <div id="path" className="bg-[#F9FAFB] px-6 lg:px-20 py-10 lg:py-14 overflow-hidden">
      <motion.h3
        className="text-[40px] lg:text-[63px] text-primary font-semibold lg:-tracking-3"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        Path Preview
      </motion.h3>
      <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-40 pt-5">
        <motion.div
          className="w-full lg:w-150"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        >
          <img
            src="/pic.svg"
            alt="Image"
            className="w-full max-w-sm lg:max-w-none"
          />
          <div className="pt-4">
            <h4 className="text-[24px] lg:text-[32px] text-primary font-semibold">
              Trust in Uncertainty
            </h4>
            <p className="text-[#535353] pt-1 text-sm lg:text-base">
              Learn to rest in God's unchanging character even when the path
              ahead is unclear or unsettling. This 7-day path is designed to
              help you rely on God's steady presence and character in whatever
              season of life you're in.
            </p>
          </div>
        </motion.div>
        <motion.div
          className="flex justify-center w-[360px] md:w-full lg:w-auto"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.25 }}
        >
          <img
            src="/preview.svg"
            alt="Image"
            className="w-[600px]  lg:max-w-none"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Path;
