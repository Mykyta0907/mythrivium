"use client";

import PropTypes from "prop-types";
import { motion } from "framer-motion";
import Container from "@/components/shared/container/Container";
import { animationHr } from "@/styles/animationVariables";
import DragAndScroll from "@/components/shared/drag-and-scroll/DragAndScroll";
import "./TableBody.scss";


export default function TableBody({ firstList, secondList }) {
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

TableBody.propTypes = {
  firstList: PropTypes.node.isRequired,
  secondList: PropTypes.node.isRequired,
};


