import React from "react";
import Link from "next/link";
import { tableNavLinks } from "@/constants/constants";
import { animationLeftToRight } from "@/styles/animationVariables";
import { motion } from "framer-motion";
import clsx from "clsx";
import "../Header.scss";


export default function DefaultHeader({ href, isActive }) {
  const MotionLink = motion(Link);

  return (
      <header className = 'header'>
        <Link className = 'header-link' custom = {0} href = {href}>Mythrivium</Link>
        <nav className = 'nav-bar'>
          {tableNavLinks.map((link, index) => (
              <MotionLink initial = 'hidden' variants = {animationLeftToRight} animate = 'visible' key = {index}
                  custom = {index} className = {clsx(
                  "nav-link animated-component",
                  isActive(link.href) && "active",
              )} href = {link.href}>
                {link.label}
              </MotionLink>
          ))}
        </nav>
      </header>
  );
}
