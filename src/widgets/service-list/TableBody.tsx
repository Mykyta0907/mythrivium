"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import Container from "@/shared/ui/Container";
import { animationHr } from "@/shared/styles/animationVariables";
import DragAndScroll from "@/features/drag-and-scroll/DragAndScroll";
import "./TableBody.scss";


export default function TableBody({ firstList, secondList }: { firstList: ReactNode; secondList: ReactNode }) {
  return (
      <Container className = 'table-container-services'>
        <motion.hr custom = {0} initial = 'hidden' animate = 'visible' variants = {animationHr} className = 'hr'/>
        <DragAndScroll type = 'rotated'>
          {firstList}
        </DragAndScroll>
        <motion.hr custom = {1} initial = 'hidden' animate = 'visible' variants = {animationHr} className = 'hr'/>
        <DragAndScroll type = 'rotated'>
          {secondList}
        </DragAndScroll>
        <motion.hr custom = {2} initial = 'hidden' animate = 'visible' variants = {animationHr} className = 'hr'/>
      </Container>
  );
}


