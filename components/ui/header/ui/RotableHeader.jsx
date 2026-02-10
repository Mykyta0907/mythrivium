import React from "react";
import { tableNavLinks } from "@/constants/constants";
import { animationLeftToRight, animationLeftToRightBtn } from "@/styles/animationVariables";
import NextPageButton from "@/components/shared/next-page-button/NextPageButton";
import { motion } from "framer-motion";
import clsx from "clsx";
import Link from "next/link";
import "../Header.scss";


export default function RotableHeader({ isActive, classNameSvg, className }) {
  const MotionLink = motion(Link);

  return (
      <>
        <header className = 'side-header'>
          <nav className = 'side-nav'>
            {tableNavLinks.map((link, index) => (
                <MotionLink initial = 'hidden' variants = {animationLeftToRight} animate = 'visible' key = {index}
                    custom = {index} className = {clsx("side-link animated-component", isActive(link.href) && "active")}
                    href = {link.href}>
                  {link.label}
                </MotionLink>
            ))}
          </nav>
        </header>
        <NextPageButton className = {className} animationBtnNext = {animationLeftToRightBtn} type = 'rotated'
            classNameSvg = {classNameSvg}/>
      </>
  );
}
