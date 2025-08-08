"use client";


import {memo, useEffect, useState} from "react";
import {motion} from "framer-motion";
import Image from "next/image";
import twoDArt from "@/public/images/NFT/7c9b680ee5326f2308d75ee90cff15c2c8e4627d.png";
import nftArt from "@/public/images/NFT/2 job.png";
import nftSGamesArt from "@/public/images/NFT/509b98965b4b4b32bfef4a000f155d09ff26ed22.png";
import threeDArt from "@/public/images/NFT/ce5798557d3bdaffd5e10fffbcb884cf3ff7ca06.png";
import nftCollectionArt from "@/public/images/NFT/7cb21eb96e2f845a3fb637308756a0b463982faa.jpg";
import {fadeUpCube} from '@/lib/animationVariables';
import './TableCube.scss';

function TableCube () {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => setShow(true), 600)
        return () => clearTimeout(timeout)
    }, [])

    return (
        <motion.div className = "first-cube" initial = {{scale: 0.8, opacity: 0}} animate = {{scale: 1, opacity: 1}}
            transition = {{duration: 0.8}}>
            <motion.div className = "twoD-art" variants = {fadeUpCube} initial = "hidden"
                animate = {show ? 'visible' : 'hidden'} custom = {0}>
                <Image className = "twoD-photo" src = {twoDArt} alt = "art-nft"/>
                <p>
                    <strong>2D </strong>generative art </p>
            </motion.div>
            <div className = "second-cube">
                <motion.div className = "nft-animated-art" variants = {fadeUpCube} initial = "hidden"
                    animate = {show ? 'visible' : 'hidden'} custom = {1}>
                    <Image className = "nft-animated-photo" width = {150} height = {150} src = {nftArt}
                        alt = "art-nft"/>
                    <p>
                        Animated <strong>NFT’s</strong>
                    </p>
                </motion.div>
                <div className = "third-cube">
                    <motion.div className = "nft-rotatable-photo" variants = {fadeUpCube} initial = "hidden"
                        animate = {show ? 'visible' : 'hidden'} custom = {2}>
                        3D rotatable NFT
                        <Image className = "nft-rotatable-art" width = {150} height = {150} src = {nftArt}
                            alt = "art-nft"/>
                    </motion.div>
                    <motion.div className = "last-cube" variants = {fadeUpCube} initial = "hidden"
                        animate = {show ? 'visible' : 'hidden'} custom = {3}>
                        NFT
                    </motion.div>
                </div>
                <motion.div className = "nfts-games-art" variants = {fadeUpCube} initial = "hidden"
                    animate = {show ? 'visible' : 'hidden'} custom = {4}>
                    <Image className = "nfts-games-photo" width = {150} height = {150} src = {nftSGamesArt}
                        alt = "art-nft"/>
                    <p>
                        <strong>NFT’s </strong>for games </p>
                </motion.div>
                <motion.div className = "threeD-art" variants = {fadeUpCube} initial = "hidden"
                    animate = {show ? 'visible' : 'hidden'} custom = {5}>
                    <p>
                        <strong>3D </strong>generative art </p>
                    <Image className = "threeD-photo" width = {150} height = {150} src = {threeDArt} alt = "art-nft"/>
                </motion.div>
            </div>
            <motion.div className = "nft-collection-art" variants = {fadeUpCube} initial = "hidden"
                animate = {show ? 'visible' : 'hidden'} custom = {6}>
                NFT collections
                <Image className = "nft-collection-photo" width = {150} height = {150} src = {nftCollectionArt}
                    alt = "art-nft"/>
            </motion.div>
        </motion.div>
    )
}


export default memo(TableCube);