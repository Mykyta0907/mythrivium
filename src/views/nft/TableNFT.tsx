"use client";


import { memo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { EASE_OUT, fadeUpCube } from "@/shared/styles/animationVariables";
import Wrapper from "@/shared/ui/Wrapper";
import Container from "@/shared/ui/Container";
import Header from "@/widgets/header/Header";
import { getFindName } from "@/shared/lib/getFindName";
import { NFTData } from "@/shared/types/global";

function TableNFT({ arrayNft }: { arrayNft: NFTData[] }) {
  const twoDArt = getFindName(arrayNft, "2D generative art") || {} as NFTData;
  const animatedNft = getFindName(arrayNft, "Animated NFT’s") || {} as NFTData;
  const threeDArt = getFindName(arrayNft, "3D rotatable NFT") || {} as NFTData;
  const nftGames = getFindName(arrayNft, "NFT’s for games") || {} as NFTData;
  const nftCollection = getFindName(arrayNft, "NFT collections") || {} as NFTData;
  const threeDGenerative = getFindName(arrayNft, "3D generative art") || {} as NFTData;

  return (
      <Wrapper className = 'nft'>
        <motion.div className = 'first-cube' initial = {{ scale: 0.8, opacity: 0 }} animate = {{ scale: 1, opacity: 1 }}
            transition = {{ duration: 0.8, ease: EASE_OUT }}>
          <motion.div className = 'twoD-art' variants = {fadeUpCube} initial = 'hidden' animate = 'visible'
              custom = {0}>
            <Image width = {150} height = {150} className = 'twoD-photo' src = {twoDArt.image} alt = 'art-nft'/>
            <strong>{twoDArt.name}</strong>
          </motion.div>
          <Container className = 'second-cube'>
            <motion.div className = 'nft-animated-art' variants = {fadeUpCube} initial = 'hidden' animate = 'visible'
                custom = {1}>
              <Image className = 'nft-animated-photo' width = {150} height = {150} src = {animatedNft.image}
                  alt = 'art-nft'/>
              <strong>{animatedNft.name}</strong>
            </motion.div>

            <Container className = 'third-cube'>
              <motion.div className = 'nft-rotatable-photo' variants = {fadeUpCube} initial = 'hidden'
                  animate = 'visible' custom = {2}>
                <strong>{threeDArt.name}</strong>
                <Image className = 'nft-rotatable-art' width = {150} height = {150} src = {animatedNft.image}
                    alt = 'art-nft'/>
              </motion.div>
              <motion.div className = 'last-cube' variants = {fadeUpCube} initial = 'hidden' animate = 'visible'
                  custom = {3}>
                NFT
              </motion.div>
            </Container>
            <motion.div className = 'nfts-games-art' variants = {fadeUpCube} initial = 'hidden' animate = 'visible'
                custom = {4}>
              <Image className = 'nfts-games-photo' width = {150} height = {150} src = {nftGames.image}
                  alt = 'art-nft'/>
              <strong>{nftGames.name}</strong>
            </motion.div>
            <motion.div className = 'threeD-art' variants = {fadeUpCube} initial = 'hidden' animate = 'visible'
                custom = {5}>
              <strong>{threeDGenerative.name}</strong>
              <Image className = 'threeD-photo' width = {150} height = {150} src = {threeDGenerative.image}
                  alt = 'art-nft'/>
            </motion.div>
          </Container>
          <motion.div className = 'nft-collection-art' variants = {fadeUpCube} initial = 'hidden' animate = 'visible'
              custom = {6}>
            <strong>{nftCollection.name}</strong>
            <Image className = 'nft-collection-photo' width = {150} height = {150} src = {nftCollection.image}
                alt = 'art-nft'/>
          </motion.div>
        </motion.div>
        <Header type = 'rotable' className = 'services-btn-next animated-component'/>
      </Wrapper>
  );
}

export default memo(TableNFT);