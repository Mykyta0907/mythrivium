"use client";

import { memo } from "react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import List from "@/components/shared/list/List";


interface PopListProps {
  classList?: string;
  classPopItem?: string;
  variant: Variants;
  imagesArray: string[];
}

function PopList({ classList, classPopItem, variant, imagesArray }: PopListProps) {
  return (
      <List className = {classList}>
        {imagesArray.map((image, index) => (
            <motion.li key = {index} custom = {index} className = {classPopItem} initial = 'hidden' animate = 'visible'
                variants = {variant}>
              <Image className = {classPopItem} width = {200} height = {200} src = {image} alt = 'photo'/>
            </motion.li>
        ))}
      </List>
  );
}

export default memo(PopList);