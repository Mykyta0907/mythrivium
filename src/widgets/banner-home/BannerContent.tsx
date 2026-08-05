"use client";

import { memo } from "react";
import Image from "next/image";
import Item from "@/shared/ui/Item";
import List from "@/shared/ui/List";
import Container from "@/shared/ui/Container";
import { HomeData } from "@/shared/types/global";
import "./BannerContent.scss";


const MIN_ITEMS_PER_COPY = 4;
const MARQUEE_PHRASE = "NFT STUDIO ART ";


function BannerContent({ dataHome }: { dataHome: HomeData[] }) {
  if (!dataHome?.length) return null;

  const itemsPerCopy = Math.max( MIN_ITEMS_PER_COPY, dataHome.length );
  const marqueeArts = Array.from(
      { length: itemsPerCopy },
      (_, index) => dataHome[index % dataHome.length],
  );
  const marqueeTxt = MARQUEE_PHRASE.repeat( MIN_ITEMS_PER_COPY );

  const renderArts = () => (
      <List className = "marquee-copy">
        { marqueeArts.map( (item, index) => (
            <Item key = { index } className = "marquee-item">
              <Image width = { 500 } height = { 500 } className = "photo-art" alt = "" src = { item.image }/>
            </Item>
        ) ) }
      </List>
  );

  return (
      <>
        <Container className = "marquee-nft-txt marquee-container">
          <Container className = "marquee-track">
            <h1 className = "marquee-txt">{ marqueeTxt }</h1>
            <span className = "marquee-txt" aria-hidden = "true">{ marqueeTxt }</span>
          </Container>
        </Container>
        <Container className = "marquee-container gallery-arts">
          <Container className = "marquee-track">
            { renderArts() }
            { renderArts() }
          </Container>
        </Container>
      </>
  );
}


export default memo( BannerContent );
