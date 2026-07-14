import React from "react";
import { tableNavLinks } from "@/shared/config/constants";
import { animationLeftToRight } from "@/shared/styles/animationVariables";
import NextPageButton from "@/features/page-navigation/NextPageButton";
import { motion } from "framer-motion";
import clsx from "clsx";
import Link from "next/link";
import "./Header.scss";


interface RotableHeaderProps {
  isActive: (path: string) => boolean;
  classNameSvg?: string;
  className?: string;
}

export default function RotableHeader({ isActive, classNameSvg, className }: RotableHeaderProps) {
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
        <NextPageButton className = {className} type = 'rotated'
            classNameSvg = {classNameSvg}/>
      </>
  );
}
