"use client";

import { motion } from "framer-motion";
import { slideDownStop } from "@/styles/animationVariables";
import Image from "next/image";
import List from "@/components/shared/list/List";
import Container from "@/components/shared/container/Container";
import Skeleton from "@/components/shared/skeleton/Skeleton";
import React, { Suspense } from "react";
import { ServiceData } from "@/types/global";


export default function FirstServiceList({ data }: { data: ServiceData[] }) {
  return (
      <Suspense fallback = {<Skeleton type = 'services'/>}>
        <List className = 'services-list'>
          {data.map((item, i) => (
              <motion.li key = {i} custom = {i} initial = 'hidden' animate = 'visible' variants = {slideDownStop}
                  className = {item.className || ""}>
                {item.type === "image" && item.src && (
                    <Image width = {200} height = {200} className = {item.imageClass || ""} src = {item.src}
                        alt = 'art'/>
                )}
                {item.type === "text" && item.content && (
                    <Container className = 'item-container'>
                      <h1 className = 'item-l-txt'>{item.title}</h1>
                      <Container className = 'item-content'>
                        {item.content.map((text: string, j: number) => (
                            <p key = {j} className = 'item-s-txt'>{text}</p>
                        ))}
                      </Container>
                    </Container>
                )}
              </motion.li>
          ))}
        </List>
      </Suspense> );
}
