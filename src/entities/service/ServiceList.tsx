"use client";

import { motion } from "framer-motion";
import { slideDownStop } from "@/shared/styles/animationVariables";
import Image from "next/image";
import List from "@/shared/ui/List";
import Container from "@/shared/ui/Container";
import Skeleton from "@/shared/ui/Skeleton";
import React, { Suspense } from "react";
import { ServiceData } from "@/shared/types/global";


interface ServiceListProps {
  data: ServiceData[];
  imageSize: number;
}

export default function ServiceList({ data, imageSize }: ServiceListProps) {
  return (
      <Suspense fallback = {<Skeleton type = 'services'/>}>
        <List className = 'services-list'>
          {data.map((item, i) => (
              <motion.li key = {i} custom = {i} initial = 'hidden' animate = 'visible' variants = {slideDownStop}
                  className = {item.className || ""}>
                {item.type === "image" && item.src && (
                    <Image width = {imageSize} height = {imageSize} className = {item.imageClass || ""} src = {item.src}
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
      </Suspense>
  );
}
