import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const testimonials = [
  {
    tag: "Retention",
    quote:
      "I read my Bible most mornings, but by lunchtime I can't remember a thing I read.",
    featured: false,
  },
  {
    tag: "Hard seasons",
    quote:
      "When my mum got sick, I knew I should trust God. I just didn't know where to find Him in the text.",
    featured: true,
  },
  {
    tag: "Overwhelm",
    quote:
      "Devotionals feel too light and commentaries feel like homework. I need something in between.",
    featured: false,
  },
  {
    tag: "Ownership",
    quote:
      "I want to understand Scripture for myself, not just repeat what I hear on Sunday.",
    featured: false,
  },
  {
    tag: "Anxiety",
    quote:
      "I know the verses about worry. They just never feel like they were written for me.",
    featured: false,
  },
  {
    tag: "Consistency",
    quote:
      "I've started so many reading plans and quit every one of them by day three.",
    featured: false,
  },
];

const What = () => {
  return (
    <section id="what" className="bg-white px-6 lg:px-20 py-14 lg:py-20">
      <motion.div
        className="max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeUp}
      >
        <div className="text-center max-w-2xl mx-auto space-y-5">
          <p className="font-medium uppercase tracking-[0.18em] text-[#52525B]">
            WHAT BELIEVERS TOLD LAMPSTAND
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold text-primary leading-tight">
            Maybe you’ve felt this about Bible study too.
          </h2>
          <p className="text-sm md:text-base text-[#52525B] leading-relaxed">
            Before building Lampstand, we asked believers what gets in the way
            of <br /> going deeper in Scripture. Their answers might sound a lot
            like yours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 lg:mt-12">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.tag}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: "easeOut",
              }}
              className={`rounded-xl p-6 flex flex-col justify-between min-h-55 ${
                item.featured
                  ? "bg-primary text-white shadow-md"
                  : "bg-[#F9FAFB] text-neutral-800 border border-neutral-200/80"
              }`}
            >
              <div>
                <span
                  className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${
                    item.featured
                      ? "bg-white/15 text-white"
                      : "bg-neutral-200/80 text-primary"
                  }`}
                >
                  {item.tag}
                </span>

                <div
                  className={`text-3xl font-serif leading-none mt-4 mb-2 select-none ${
                    item.featured ? "text-white/40" : "text-[#335E78]/40"
                  }`}
                  aria-hidden="true"
                >
                  “
                </div>

                <p
                  className={`text-sm md:text-[15px] leading-relaxed ${
                    item.featured ? "text-white/95" : "text-[#1F2937]"
                  }`}
                >
                  {item.quote}
                </p>
              </div>

              <p
                className={`text-xs mt-6 ${
                  item.featured ? "text-white/75" : "text-[#52525B]"
                }`}
              >
                — Lampstand survey respondent
              </p>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm md:text-base font-semibold text-primary mt-10 lg:mt-12 max-w-xl mx-auto">
          You’re in good company — and these are exactly the moments Lampstand
          was built for.
        </p>
      </motion.div>
    </section>
  );
};

export default What;
