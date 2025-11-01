"use client";


import {memo, useState} from "react";
import {motion} from "framer-motion";
import Image from "next/image";
import {fadeUpCube} from '@/styles/animationVariables';
import Wrapper from '@/components/shared/wrapper/Wrapper';
import PropTypes from "prop-types";
import Header from "@/components/ui/header/Header";

function TableNFT ({arrayNft}) {
    const [itemsNft, setItemsNft] = useState(arrayNft);
    const twoDArt = itemsNft.find(item => item.name === "2D generative art");
    const animatedNft = itemsNft.find(item => item.name === "Animated NFT’s");
    const threeDArt = itemsNft.find(item => item.name === "3D rotatable NFT");
    const nftGames = itemsNft.find(item => item.name === "NFT’s for games");
    const nftCollection = itemsNft.find(item => item.name === "NFT collections");
    const threeDGenerative = itemsNft.find(item => item.name === "3D generative art");

    return (
        <Wrapper className = 'nft'>
            <motion.div className = "first-cube" initial = {{scale: 0.8, opacity: 0}} animate = {{scale: 1, opacity: 1}}
                transition = {{duration: 0.8}}>
                <motion.div className = "twoD-art" variants = {fadeUpCube} initial = "hidden" animate = "visible"
                    custom = {0}>
                    <Image width = {150} height = {150} className = "twoD-photo" src = {twoDArt.image} alt = "art-nft"/>
                    <strong>{twoDArt.name}</strong>
                </motion.div>
                <div className = "second-cube">
                    <motion.div className = "nft-animated-art" variants = {fadeUpCube} initial = "hidden"
                        animate = "visible" custom = {1}>
                        <Image className = "nft-animated-photo" width = {150} height = {150} src = {animatedNft.image}
                            alt = "art-nft"/>
                        <strong>{animatedNft.name}</strong>
                    </motion.div>
                    <div className = "third-cube">
                        <motion.div className = "nft-rotatable-photo" variants = {fadeUpCube} initial = "hidden"
                            animate = "visible" custom = {2}>
                            <strong>{threeDArt.name}</strong>
                            <Image className = "nft-rotatable-art" width = {150} height = {150}
                                src = {animatedNft.image} alt = "art-nft"/>
                        </motion.div>
                        <motion.div className = "last-cube" variants = {fadeUpCube} initial = "hidden"
                            animate = "visible" custom = {3}>
                            NFT
                        </motion.div>
                    </div>
                    <motion.div className = "nfts-games-art" variants = {fadeUpCube} initial = "hidden"
                        animate = "visible" custom = {4}>
                        <Image className = "nfts-games-photo" width = {150} height = {150} src = {nftGames.image}
                            alt = "art-nft"/>
                        <strong>{nftGames.name}</strong>
                    </motion.div>
                    <motion.div className = "threeD-art" variants = {fadeUpCube} initial = "hidden" animate = "visible"
                        custom = {5}>
                        <strong>{threeDGenerative.name}</strong>
                        <Image className = "threeD-photo" width = {150} height = {150} src = {threeDGenerative.image}
                            alt = "art-nft"/>
                    </motion.div>
                </div>
                <motion.div className = "nft-collection-art" variants = {fadeUpCube} initial = "hidden"
                    animate = "visible" custom = {6}>
                    <strong>{nftCollection.name}</strong>
                    <Image className = "nft-collection-photo" width = {150} height = {150} src = {nftCollection.image}
                        alt = "art-nft"/>
                </motion.div>
            </motion.div>
            <Header type = 'rotable' className = 'services-btn-next animated-component'/>
        </Wrapper>
    )
}

TableNFT.propTypes = {
    arrayNft: PropTypes.array.isRequired,
}

export default memo(TableNFT);