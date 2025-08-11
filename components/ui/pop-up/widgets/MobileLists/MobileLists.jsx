"use client";

import PropTypes from 'prop-types';
import {motion} from "framer-motion";
import {animationLeftToRight} from "@/lib/animationVariables";
import Image from "next/image";
import './MobileLists.scss';

export default function MobileLists ({imagesArray,itemId}) {
    return (
        <ul className = 'mobile-pop-list' key = {itemId}>
            {imagesArray.map((image, index) => (
                <motion.li key = {index} custom = {index} className = 'mobile-pop-item' initial = "hidden"
                    animate = "visible" variants = {animationLeftToRight}>
                    <Image className = 'mobile-pop-item' width = {200} height = {200} key = {index} src = {image}
                        alt = 'photo'/>
                </motion.li>
            ))}
        </ul>
    )
}


MobileLists.propTypes = {
    imagesArray: PropTypes.array.isRequired,
    itemId: PropTypes.string.isRequired,
}