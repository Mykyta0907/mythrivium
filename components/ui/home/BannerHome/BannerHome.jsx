"use client";


import PropTypes from "prop-types";
import Container from "@/components/shared/container/Container";
import { motion } from "framer-motion";
import { animationLeftToRight } from "@/styles/animationVariables";
import "./BannerHome.scss";


export default function BannerHome({ children }) {
  const linesCount = 3;

  const renderLines = (className) =>
      Array.from({ length: linesCount }, (_, i) => (
          <hr key = {i} className = {className}/>
      ));

  return (
      <motion.aside initial = 'hidden' animate = 'visible' variants = {animationLeftToRight} className = 'home-content'>
        <Container className = 'header-box-line box-line'>
          {renderLines("line-1 line")}
        </Container>
        {children}
        <Container className = 'footer-box-line box-line'>
          {renderLines("line-2 line")}
        </Container>
      </motion.aside>
  );
}

BannerHome.propTypes = {
  children: PropTypes.node.isRequired,
};
