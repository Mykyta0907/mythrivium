"use client";


import { motion } from "framer-motion";
import type { WrapperFooterProps } from "@/shared/types/components";
import { animationRightToLeft } from "@/shared/styles/animationVariables";
import "./WrapperFooter.scss";


export default function WrapperFooter({ children, type = "default" }: WrapperFooterProps) {
  switch (type.toLowerCase()) {

    case "default":
      return (
          <footer className="f-home">
            { children }
            <motion.h3 variants={ animationRightToLeft } initial="hidden" animate="visible"
                       className="f-side-txt">
              We are a studio that develops and creates digital art.
            </motion.h3>
          </footer>
      );

    case "modal":
      return (
          <footer className="f-modal">
            { children }
            <motion.h3 variants={ animationRightToLeft } initial="hidden" animate="visible"
                       className="f-modal-txt">
              mythriviumofficial@gmail.com
            </motion.h3>
          </footer>
      );

    default:
      return null;
  }
}
