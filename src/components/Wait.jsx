import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../frontend/convex/_generated/api";
import { motion, AnimatePresence } from "framer-motion";
import Input from "./ui/Input";
import Button from "./ui/Button";

const Wait = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // null | 'success' | 'already' | 'error'
  const [errorMessage, setErrorMessage] = useState("");

  const joinWaitlist = useMutation(api.waitlist.join);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const targetEmail = email.trim();
    if (!targetEmail) return;

    setLoading(true);
    setStatus(null);
    setErrorMessage("");

    try {
      const result = await joinWaitlist({ email: targetEmail });
      if (result.success) {
        if (result.alreadyExists) {
          setStatus("already");
        } else {
          setStatus("success");
          setEmail("");
        }
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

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
          className="flex flex-col gap-3 w-full sm:w-auto items-center lg:items-start"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 sm:gap-5 w-full sm:w-auto">
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
              className="pl-4 py-3 sm:py-2 w-full sm:w-100 bg-white text-black"
            />
            <Button
              type="submit"
              disabled={loading}
              title={loading ? "Joining..." : "Join the waitlist"}
              className="px-8 py-3 sm:py-2.5 w-full sm:w-auto"
            />
          </form>

          <div className="h-6">
            <AnimatePresence mode="wait">
              {status === "success" && (
                <motion.p
                  key="success"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-emerald-600 font-semibold text-[13px]"
                >
                  Welcome! You've joined the early access waitlist.
                </motion.p>
              )}
              {status === "already" && (
                <motion.p
                  key="already"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-[#345A70] font-semibold text-[13px]"
                >
                  You are already on the early access waitlist!
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  key="error"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-red-500 font-semibold text-[13px]"
                >
                  {errorMessage || "An error occurred. Please try again."}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Wait;
