import { Variants } from "framer-motion";


const animationLeftToRight: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.7,
      duration: 0.4,
      ease: "easeOut",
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
      ease: "easeOut",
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
      ease: "easeOut",
    },
  }),
};

const animationHr: Variants = {
  hidden: { opacity: 0, width: 0 },
  visible: (i: number) => ({
    opacity: 1,
    y: -30,
    width: "1",
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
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
      ease: [
        0.4,
        0,
        0.2,
        1,
      ], // плавное замедление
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
      ease: [
        0.4,
        0,
        0.2,
        1,
      ],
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
      ease: "easeOut",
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
};
