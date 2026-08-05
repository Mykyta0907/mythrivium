import { Easing, Variants } from "framer-motion";

const EASE_OUT: Easing = [0.16, 1, 0.3, 1];

const animationLeftToRight: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.7,
      duration: 0.4,
      ease: EASE_OUT,
    },
  }),
};

const animationRightToLeft: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.7,
      duration: 0.4,
      ease: EASE_OUT,
    },
  }),
};

const animationTopToBottom: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.6,
      duration: 0.4,
      ease: EASE_OUT,
    },
  }),
};

const animationBtnNext: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 2,
      duration: 1,
      ease: EASE_OUT,
    },
  }),
};

const animationLeftToRightBtn: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 2,
      duration: 1,
      ease: EASE_OUT,
    },
  }),
};

const animationHr: Variants = {
  hidden: { opacity: 0, height: 0 },
  visible: (i: number) => ({
    opacity: 1,
    y: -30,
    height: "100vh",
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: EASE_OUT,
    },
  }),
};

const slideDownStop: Variants = {
  hidden: {
    y: -100,
    opacity: 0,
  },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: EASE_OUT,
      delay: i * 0.1,
    },
  }),
};

const slideRightSide: Variants = {
  hidden: {
    x: -100,
    opacity: 0,
  },
  visible: (i: number) => ({
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: EASE_OUT,
      delay: i * 0.1,
    },
  }),
};

const fadeUpCube: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.4,
      duration: 0.6,
      ease: EASE_OUT,
    },
  }),
};


export {
  animationLeftToRight,
  animationRightToLeft,
  animationTopToBottom,
  animationBtnNext,
  animationLeftToRightBtn,
  animationHr,
  slideDownStop,
  fadeUpCube,
  slideRightSide,
  EASE_OUT,
};
