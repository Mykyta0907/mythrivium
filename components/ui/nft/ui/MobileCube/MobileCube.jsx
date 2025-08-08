"use client";


import twoDArt from "@/public/images/NFT/7c9b680ee5326f2308d75ee90cff15c2c8e4627d.png";
import nftArt from "@/public/images/NFT/2 job.png";
import nftSGamesArt from "@/public/images/NFT/509b98965b4b4b32bfef4a000f155d09ff26ed22.png";
import threeDArt from "@/public/images/NFT/ce5798557d3bdaffd5e10fffbcb884cf3ff7ca06.png";
import nftCollectionArt from "@/public/images/NFT/7cb21eb96e2f845a3fb637308756a0b463982faa.jpg";
import {memo, useEffect, useState} from "react";
import Image from "next/image";
import {motion} from "framer-motion";
import {animationLeftToRight} from "@/lib/animationVariables";
import './MobileCube.scss';

function MobileCube () {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => setShow(true), 600)
        return () => clearTimeout(timeout)
    }, []);

    return (
        <>
            <div className = "box-style">
                <motion.div className = 'twoD-box' initial = "hidden" variants = {animationLeftToRight}
                    animate = "visible" custom = {3}>
                    <Image className = "nft-photo" src = {twoDArt} alt = 'photo'/>
                    <p className = 'twoD-box-txt'><strong>2D</strong> generative art</p>
                </motion.div>
                <motion.div className = 'threeD-box' initial = "hidden" variants = {animationLeftToRight}
                    animate = "visible" custom = {4}>
                    <p className = 'threeD-box-txt'><strong>3D</strong> rotatable NFT</p>
                    <Image className = "nft-photo" src = {nftArt} alt = 'photo'/>
                </motion.div>
            </div>
            <motion.hr initial = "hidden" variants = {animationLeftToRight} animate = "visible" custom = {0}
                className = "box-hr"/>
            <div className = "middle-box-style">
                <motion.div className = 'animated-box' initial = "hidden" variants = {animationLeftToRight}
                    animate = "visible" custom = {5}>
                    <Image className = "nft-photo" src = {nftArt} alt = 'photo'/>
                    <p className = 'animated-box-txt'>Animated <strong>NFT’s</strong></p>
                </motion.div>
            </div>
            <motion.hr initial = "hidden" variants = {animationLeftToRight} animate = "visible" custom = {1}
                className = "box-hr"/>
            <div className = "box-style">
                <motion.div className = 'collections-box' initial = "hidden" variants = {animationLeftToRight}
                    animate = "visible" custom = {6}>
                    <p className = 'collections-box-txt'><strong>NFT</strong> collections</p>
                    <Image className = "nft-photo" src = {nftSGamesArt} alt = 'photo'/>
                </motion.div>
                <motion.div className = 'generative-box' initial = "hidden" variants = {animationLeftToRight}
                    animate = "visible" custom = {7}>
                    <Image className = "nft-photo" src = {threeDArt} alt = 'photo'/>
                    <p className = 'generative-box-txt'><strong>3D</strong> generative art</p>
                </motion.div>
            </div>
            <motion.hr initial = "hidden" variants = {animationLeftToRight} animate = "visible" custom = {2}
                className = "box-hr"/>
            <div className = "last-box-style">
                <motion.div className = 'games-box' initial = "hidden" variants = {animationLeftToRight}
                    animate = "visible" custom = {8}>
                    <p className = 'games-box-txt'><strong>NFT’s</strong> for games</p>
                    <Image className = "nft-photo" src = {nftCollectionArt} alt = 'photo'/>
                </motion.div>
            </div>
        </>
    )
}


export default memo(MobileCube);