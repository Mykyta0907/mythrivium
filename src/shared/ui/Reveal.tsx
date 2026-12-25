"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";


export default function Reveal({ children }: { children: ReactNode }) {
  return (
      <motion.div
          initial={ { opacity: 0, y: 32 } }
          whileInView={ { opacity: 1, y: 0 } }
          viewport={ { once: true, amount: 0.15 } }
          transition={ { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
      >
        { children }
      </motion.div>
  );
}
