"use client";

import PropTypes from "prop-types";
import { memo } from "react";
import Image from "next/image";
import Item from "@/components/shared/item/Item";
import List from "@/components/shared/list/List";
import Container from "@/components/shared/container/Container";
import "./BannerContent.scss";


function BannerContent({ dataHome }) {
  const arrayText = [
    "NFT STUDIO ART ",
    "NFT STUDIO ART ",
    "NFT STUDIO ART ",
    "NFT STUDIO ART ",
  ];

  if (!dataHome) return null;


  return (
      <>
        <Container className = 'marquee-nft-txt marquee-container'>
          <Container className = 'marquee-track'>
            <Container className = 'marquee-content'>
              <h1 className = 'marquee-txt'>
                {arrayText.map((text) => text)}
              </h1>
            </Container>
          </Container>
        </Container>
        <Container className = 'marquee-container gallery-arts'>
          <Container className = 'marquee-track'>
            <List className = 'marquee-content additional-track'>
              {dataHome.map((item) => {
                return (
                    <Item key = {item._id}>
                      <Image width = {500} height = {500} className = 'photo-art' alt = 'photo' src = {item?.image}/>
                    </Item>
                );
              })}
              {dataHome.map((item) => {
                return (
                    <Item key = {item._id}>
                      <Image width = {500} height = {500} className = 'photo-art' alt = 'photo' src = {item?.image}/>
                    </Item>
                );
              })}
            </List>
          </Container>
        </Container>
      </>
  );
}


BannerContent.propTypes = {
  dataHome: PropTypes.array.isRequired,
};

export default memo(BannerContent);

