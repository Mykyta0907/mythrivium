"use client";


import {memo} from "react";
import PropTypes from "prop-types";
import {icons} from "@/constants/constants";
import {animationLeftToRight, animationTopToBottom} from "@/styles/animationVariables";
import {motion} from "framer-motion";
import List from "@/components/shared/list/List";

function SocialList ({type = 'default'}) {
    switch (type.toLowerCase()) {

    case "default":
        return (
            <List className = 'social-list'>
                {icons.map((icon, index) => (
                    <motion.li key = {index} custom = {index} initial = "hidden" animate = "visible"
                        variants = {animationTopToBottom}>
                        {icon}
                    </motion.li>
                ))}
            </List>
        )

    case "rotated":
        return (
            <List className = 'description-list'>
                {icons.map((icon, index) => (
                    <motion.li key = {index} custom = {index} initial = "hidden" animate = "visible"
                        variants = {animationLeftToRight}>
                        {icon}
                    </motion.li>
                ))}
            </List>
        )


    default:
        return null;
    }
}

SocialList.propTypes = {
    type: PropTypes.string
}

export default memo(SocialList);