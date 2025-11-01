"use client";


import {memo, useCallback, useState} from "react";
import Image from "next/image";
import {motion} from "framer-motion";
import {animationLeftToRight} from "@/styles/animationVariables";
import Wrapper from '@/components/shared/wrapper/Wrapper';
import PropTypes from "prop-types";
import Header from "@/components/ui/header/Header";
import ModalBar from "@/components/ui/modal-bar/ModalBar";

function MobileNFT ({arrayNft}) {
    const [itemsNft, setItemsNft] = useState(arrayNft);
    const twoDArt = itemsNft.find(item => item.name === "2D generative art");
    const animatedNft = itemsNft.find(item => item.name === "Animated NFT’s");
    const [open, setOpen] = useState(false);
    const toggleModal = useCallback(() => setOpen(prev => !prev), []);

    const threeDArt = itemsNft.find(item => item.name === "3D rotatable NFT");
    const nftGames = itemsNft.find(item => item.name === "NFT’s for games");
    const nftCollection = itemsNft.find(item => item.name === "NFT collections");
    const threeDGenerative = itemsNft.find(item => item.name === "3D generative art");

    return (
        <>
            <Header toggleModal = {toggleModal} type = "mobile"/>
            <Wrapper className = 'nft-mobile'>
                <div className = "box-style">
                    <motion.div className = 'twoD-box' initial = "hidden" variants = {animationLeftToRight}
                        animate = "visible" custom = {3}>
                        <Image width = {150} height = {150} className = "nft-photo" src = {twoDArt.image}
                            alt = 'photo'/>
                        <strong className = 'twoD-box-txt'>{twoDArt.name}</strong>
                    </motion.div>
                    <motion.div className = 'threeD-box' initial = "hidden" variants = {animationLeftToRight}
                        animate = "visible" custom = {4}>
                        <strong className = 'threeD-box-txt'>{threeDArt.name}</strong>
                        <Image width = {150} height = {150} className = "nft-photo" src = {threeDArt.image}
                            alt = 'photo'/>
                    </motion.div>
                </div>
                <motion.hr initial = "hidden" variants = {animationLeftToRight} animate = "visible" custom = {0}
                    className = "box-hr"/>
                <div className = "middle-box-style">
                    <motion.div className = 'animated-box' initial = "hidden" variants = {animationLeftToRight}
                        animate = "visible" custom = {5}>
                        <Image width = {150} height = {150} className = "nft-photo" src = {animatedNft.image}
                            alt = 'photo'/>
                        <strong className = 'animated-box-txt'>{animatedNft.name}</strong>
                    </motion.div>
                </div>
                <motion.hr initial = "hidden" variants = {animationLeftToRight} animate = "visible" custom = {1}
                    className = "box-hr"/>
                <div className = "box-style">
                    <motion.div className = 'collections-box' initial = "hidden" variants = {animationLeftToRight}
                        animate = "visible" custom = {6}>
                        <strong className = 'collections-box-txt'>{nftCollection.name}</strong>
                        <Image width = {150} height = {150} className = "nft-photo" src = {nftCollection.image}
                            alt = 'photo'/>
                    </motion.div>
                    <motion.div className = 'generative-box' initial = "hidden" variants = {animationLeftToRight}
                        animate = "visible" custom = {7}>
                        <Image width = {150} height = {150} className = "nft-photo" src = {threeDGenerative.image}
                            alt = 'photo'/>
                        <strong className = 'generative-box-txt'>{threeDGenerative.name}</strong>
                    </motion.div>
                </div>
                <motion.hr initial = "hidden" variants = {animationLeftToRight} animate = "visible" custom = {2}
                    className = "box-hr"/>
                <div className = "last-box-style">
                    <motion.div className = 'games-box' initial = "hidden" variants = {animationLeftToRight}
                        animate = "visible" custom = {8}>
                        <strong className = 'games-box-txt'>{nftGames.name}</strong>
                        <Image width = {150} height = {150} className = "nft-photo" src = {nftGames.image}
                            alt = 'photo'/>
                    </motion.div>
                </div>
            </Wrapper>
            {open && <ModalBar toggleModal = {toggleModal}/>}
        </>
    )
}

MobileNFT.propTypes = {
    arrayNft: PropTypes.array.isRequired,
}

export default memo(MobileNFT);