import { motion } from "framer-motion";
import Card from "./ui/Card";

const Data = [
  {
    pic: "/path.svg",
    title: "Choose your path",
    description:
      "Pick a theme that meets you in your current season—trust, peace, identity, or faithfulness.",
  },
  {
    pic: "/book.svg",
    title: "Explore Scripture",
    description:
      "Engage with carefully selected passages through a simple 10-minute guided study experience.",
  },
  {
    pic: "/light.svg",
    title: "Discover God's Character",
    description:
      "Uncover the context behind the text and what it reveals about who God is.",
  },
  {
    pic: "/plant.svg",
    title: "Grow Steadily",
    description:
      "Over seven days, build deeper understanding, stronger trust, and lasting spiritual formation.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const HowitWorks = () => {
  return (
    <div
      id="how-it-works"
      className="bg-secondary px-6 lg:px-20 py-10 lg:py-14 flex flex-col lg:flex-row items-start gap-10 lg:gap-40"
    >
      <motion.div
        className="w-full lg:w-auto"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h2 className="text-[40px] lg:text-[63px] text-primary font-semibold lg:mt-20">
          How it Works
        </h2>
        <p className="text-accent text-sm lg:text-base mt-3 lg:mt-0">
          A guided approach to Scripture that helps you move from{" "}
          <br className="hidden md:block" /> reading God's Word to understanding
          and trusting Him more <br className="hidden md:block" /> deeply.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:w-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {Data.map((item, index) => (
          <motion.div key={index} variants={cardVariants}>
            <Card
              pic={item.pic}
              title={item.title}
              description={item.description}
              className={`w-full lg:w-69.75 ${index === 0 ? "bg-primary" : "bg-white"}`}
              titleClass={index === 0 ? "text-white" : "text-[#535353]"}
              descClass={index === 0 ? "text-white" : "text-accent"}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default HowitWorks;
