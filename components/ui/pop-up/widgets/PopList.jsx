"use client";

import PropTypes from 'prop-types';
import {memo} from 'react'
import {motion} from 'framer-motion';
import Image from "next/image";
import List from "@/components/shared/list/List";


function PopList ({classList, classPopItem, variant, imagesArray, itemId}) {
    return (
        <List className = {classList}>
            {imagesArray.map((image, index) => (
                <motion.li key = {index} custom = {index} className = {classPopItem} initial = "hidden"
                    animate = "visible" variants = {variant}>
                    <Image className = {classPopItem} width = {200} height = {200} src = {image} alt = 'photo'/>
                </motion.li>
            ))}
        </List>
    )
}


PopList.propTypes = {
    imagesArray: PropTypes.array.isRequired,
    itemId: PropTypes.string.isRequired,
    classList:PropTypes.string,
    classPopItem:PropTypes.string,
    variant:PropTypes.string,
}

export default memo(PopList);