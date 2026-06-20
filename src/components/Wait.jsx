import { motion } from "framer-motion";
import Input from "./ui/Input";
import Button from "./ui/Button";

const Wait = () => {
  return (
    <div
      id="wait"
      className="bg-secondary relative w-full h-auto py-16 lg:py-0 lg:h-65 overflow-hidden"
    >
      <img
        src="/elispe1.svg"
        alt="ellipse"
        className="absolute top-0 right-0 w-32 md:w-auto"
      />
      <img
        src="/elispe2.svg"
        alt="ellipse"
        className="absolute bottom-0 left-0 w-32 md:w-auto"
      />
      <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-10 h-full relative z-10 px-6 lg:px-0 text-center lg:text-left">
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h4 className="text-[25px] lg:text-[40px] font-semibold text-primary leading-tight lg:leading-10">
            Be the first to experience{" "}
            <br className="hidden lg:block" />
            Lampstand.
          </h4>
          <p className="font-medium text-primary text-sm md:text-base">
            We're opening early access to a small group of{" "}
            <br className="hidden lg:block" /> believers. Drop your email and
            we'll reach out <br className="hidden lg:block" /> when it's ready.
          </p>
        </motion.div>
        <motion.div
          className="flex flex-col sm:flex-row gap-4 sm:gap-5 w-full sm:w-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <Input className="pl-4 py-3 sm:py-2 w-full sm:w-100 bg-white" />
          <Button
            title="Join the waitlist"
            className="px-8 py-3 sm:py-2.5 w-full sm:w-auto"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Wait;
