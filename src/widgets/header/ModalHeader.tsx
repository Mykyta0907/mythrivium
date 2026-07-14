import React from "react";
import Link from "next/link";
import { tableNavLinks } from "@/shared/config/constants";
import { animationLeftToRight } from "@/shared/styles/animationVariables";
import { motion } from "framer-motion";
import clsx from "clsx";
import "./Header.scss";


export default function ModalHeader({ href, isActive }: { href: string; isActive: (path: string) => boolean }) {
  const MotionLink = motion(Link);

  return (
      <>
        <header className = 'header-modal'>
          <Link className = 'modal-link' href = {href}>Mythrivium</Link>
        </header>
        <nav className = 'modal-nav-bar'>
          {tableNavLinks.map((link, index) => (
              <MotionLink initial = 'hidden' variants = {animationLeftToRight} animate = 'visible' key = {index}
                  custom = {index} className = {clsx("nav-link animated-component", isActive(link.href) && "active")}
                  href = {link.href}>
                {link.label}
              </MotionLink>
          ))}
        </nav>
      </>
  );
}
