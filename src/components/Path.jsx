import { motion } from "framer-motion";
import Button from "./ui/Button";

const pathDays = [
  { day: "Day 1", title: "Naming the Struggle" },
  { day: "Day 2", title: "God's Perspective" },
  { day: "Day 3", title: "Jesus and Worry" },
  { day: "Day 4", title: "Honest Prayer" },
  { day: "Day 5", title: "Waiting for God's Timing" },
  { day: "Day 6", title: "Practicing Trust" },
  { day: "Day 7", title: "Walking Forward in Faith" },
];

const Path = () => {
  return (
    <div
      id="path"
      className="bg-[#F9FAFB] px-6 lg:px-20 py-10 lg:py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h3
          className="text-[32px] lg:text-[48px] text-primary font-semibold tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Preview a Lampstand Path
        </motion.h3>

        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-16 pt-6 lg:pt-8">
          {/* Left column */}
          <motion.div
            className="w-full lg:w-[44%]"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <img
              src="/Lampstand-Dashboard-Illustration.png"
              alt="Illustration of a sailboat on rough waves for the Lampstand Trust in Uncertainty Bible study path"
              className="w-full  object-cover"
            />
            <div className="pt-5">
              <h4 className="text-[22px] lg:text-[26px] text-primary font-semibold">
                Trust in Uncertainty
              </h4>
              <p className="text-[#535353] pt-2 text-sm lg:text-[15px] leading-relaxed">
                Learn to rest in God's unchanging character even when the path
                ahead is unclear or unsettling. This 7-day Lampstand path helps
                you rely on God's steady presence in whatever season of life
                you're in.
              </p>
            </div>
          </motion.div>

          {/* Right column: Day list with bottom fade + Start This Path CTA */}
          <motion.div
            className="relative w-full lg:w-[56%]"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          >
            <div className="divide-y divide-neutral-200/80">
              {pathDays.map((item, idx) => (
                <div
                  key={item.day}
                  className={`flex items-center justify-between py-3.5 px-2 ${
                    idx >= 5 ? "opacity-40" : idx === 4 ? "opacity-75" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="text-primary/70 text-sm font-medium select-none"
                      aria-hidden="true"
                    >
                      ✳
                    </span>
                    <div>
                      <p className="text-xs text-neutral-500">{item.day}</p>
                      <p className="text-sm lg:text-base font-medium text-neutral-900">
                        {item.title}
                      </p>
                    </div>
                  </div>

                  <span
                    className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <svg
                      className="w-3 h-3 ml-0.5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom fade overlay + CTA button */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#F9FAFB] via-[#F9FAFB]/90 to-transparent flex items-end justify-center pb-2">
              <div className="pointer-events-auto">
                <a href="#wait">
                  <Button
                    title="Start This Path"
                    className="px-7 py-2.5 text-sm font-medium rounded-lg shadow-sm"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Path;
