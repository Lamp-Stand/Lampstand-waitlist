import React from "react";

const MOTION_PROPS = [
  "initial",
  "animate",
  "exit",
  "variants",
  "transition",
  "whileInView",
  "whileHover",
  "whileTap",
  "whileFocus",
  "whileDrag",
  "viewport",
  "custom",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "drag",
  "dragConstraints",
  "dragElastic",
  "dragMomentum",
  "layout",
  "layoutId",
];

const createMotionElement = (tag) =>
  React.forwardRef((props, ref) => {
    const rest = { ...props };
    for (const key of MOTION_PROPS) delete rest[key];
    return React.createElement(tag, { ...rest, ref });
  });

const cache = new Map();

export const motion = new Proxy(
  {},
  {
    get: (_, tag) => {
      if (typeof tag !== "string") return undefined;
      if (!cache.has(tag)) cache.set(tag, createMotionElement(tag));
      return cache.get(tag);
    },
  }
);

export const AnimatePresence = ({ children }) => children;
export const useInView = () => true;
