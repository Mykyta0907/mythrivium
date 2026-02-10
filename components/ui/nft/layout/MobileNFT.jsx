"use client";


import Image from "next/image";
import { motion } from "framer-motion";
import { animationLeftToRight } from "@/styles/animationVariables";
import Wrapper from "@/components/shared/wrapper/Wrapper";
import PropTypes from "prop-types";
import Header from "@/components/ui/header/Header";
import ModalBar from "@/components/ui/modal-bar/ModalBar";
import Container from "@/components/shared/container/Container";
import { useToggle } from "@/hooks/useToggle";
import { getFindName } from "@/helper/getFindName";
import { Suspense } from "react";

export default function MobileNFT({ arrayNft }) {
  const { toggleModal, state } = useToggle();
  const twoDArt = getFindName(arrayNft, "2D generative art");
  const animatedNft = getFindName(arrayNft, "Animated NFT’s");
  const threeDArt = getFindName(arrayNft, "3D rotatable NFT");
  const nftGames = getFindName(arrayNft, "NFT’s for games");
  const nftCollection = getFindName(arrayNft, "NFT collections");
  const threeDGenerative = getFindName(arrayNft, "3D generative art");

  return (
      <>
        <Header toggleModal = {toggleModal} type = 'mobile'/>
        <Wrapper className = 'nft-mobile'>
          <Suspense fallback = {null}>
            <Container className = 'box-style'>
              <motion.div className = 'twoD-box' initial = 'hidden' variants = {animationLeftToRight}
                  animate = 'visible' custom = {3}>
                <Image width = {150} height = {150} className = 'nft-photo' src = {twoDArt.image} alt = 'photo'/>
                <strong className = 'twoD-box-txt'>{twoDArt.name}</strong>
              </motion.div>
              <motion.div className = 'threeD-box' initial = 'hidden' variants = {animationLeftToRight}
                  animate = 'visible' custom = {4}>
                <strong className = 'threeD-box-txt'>{threeDArt.name}</strong>
                <Image width = {150} height = {150} className = 'nft-photo' src = {threeDArt.image} alt = 'photo'/>
              </motion.div>
            </Container>
          </Suspense>
          <motion.hr initial = 'hidden' variants = {animationLeftToRight} animate = 'visible' custom = {0}
              className = 'box-hr'/>
          <Suspense fallback = {null}>
            <Container className = 'middle-box-style'>
              <motion.div className = 'animated-box' initial = 'hidden' variants = {animationLeftToRight}
                  animate = 'visible' custom = {5}>
                <Image width = {150} height = {150} className = 'nft-photo' src = {animatedNft.image} alt = 'photo'/>
                <strong className = 'animated-box-txt'>{animatedNft.name}</strong>
              </motion.div>
            </Container>
          </Suspense>
          <motion.hr initial = 'hidden' variants = {animationLeftToRight} animate = 'visible' custom = {1}
              className = 'box-hr'/>
          <Suspense fallback = {null}>
            <Container className = 'box-style'>
              <motion.div className = 'collections-box' initial = 'hidden' variants = {animationLeftToRight}
                  animate = 'visible' custom = {6}>
                <strong className = 'collections-box-txt'>{nftCollection.name}</strong>
                <Image width = {150} height = {150} className = 'nft-photo' src = {nftCollection.image} alt = 'photo'/>
              </motion.div>
              <motion.div className = 'generative-box' initial = 'hidden' variants = {animationLeftToRight}
                  animate = 'visible' custom = {7}>
                <Image width = {150} height = {150} className = 'nft-photo' src = {threeDGenerative.image}
                    alt = 'photo'/>
                <strong className = 'generative-box-txt'>{threeDGenerative.name}</strong>
              </motion.div>
            </Container>
          </Suspense>
          <motion.hr initial = 'hidden' variants = {animationLeftToRight} animate = 'visible' custom = {2}
              className = 'box-hr'/>
          <Suspense fallback = {null}>
            <Container className = 'last-box-style'>
              <motion.div className = 'games-box' initial = 'hidden' variants = {animationLeftToRight}
                  animate = 'visible' custom = {8}>
                <strong className = 'games-box-txt'>{nftGames.name}</strong>
                <Image width = {150} height = {150} className = 'nft-photo' src = {nftGames.image} alt = 'photo'/>
              </motion.div>
            </Container>
          </Suspense>
        </Wrapper>
        {state && <ModalBar toggleModal = {toggleModal}/>}
      </>
  );
}

MobileNFT.propTypes = {
  arrayNft: PropTypes.array.isRequired,
};

