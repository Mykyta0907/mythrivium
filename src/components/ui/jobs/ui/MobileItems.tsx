"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { slideRightSide } from "@/styles/animationVariables";
import Image from "next/image";
import Link from "next/link";
import List from "@/components/shared/list/List";
import Container from "@/components/shared/container/Container";
import { JobData } from "@/types/global";


function MobileItems({ group }: { group: JobData[] }) {
  return (
      <List className = 'mobile-list'>
        {group.map((item, i) => (
            <motion.li key = {item.id} className = {`mobile-${item.styleKey}-item`} variants = {slideRightSide}
                initial = 'hidden' animate = 'visible' custom = {i}>
              <Image width = {240} height = {240} alt = 'jobs-art' src = {item.image}/>
              <Container className = {`mobile-${item.styleKey}-content`}>
                <h2 className = {`mobile-${item.styleKey}-l-txt`}>{item.name}</h2>
                <p className = {`mobile-${item.styleKey}-s-txt`}>{item.description}</p>
                <Link className = 'mobile-look-more-txt' href = {`/jobs/${item.name}`}>
                  look more
                </Link>
              </Container>
            </motion.li>
        ))}
      </List>
  );
}

export default memo(MobileItems);

