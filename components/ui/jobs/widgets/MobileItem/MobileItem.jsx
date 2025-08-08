"use client";

import PropTypes from 'prop-types';
import {memo} from "react";
import {motion} from "framer-motion";
import {slideRightSide} from "@/lib/animationVariables";
import Image from "next/image";
import Link from "next/link";

function MobileItem ({group}) {

    return (
        <ul className = "mobile-list">
            {group.map((item, i) => (
                <motion.li key = {item.id} className = {`mobile-${item.styleKey}-item`} variants = {slideRightSide}
                    initial = "hidden" animate = "visible" custom = {i}>
                    <Image width = {240} height = {240} alt = "jobs-art" src = {item.image}/>
                    <div className = {`mobile-${item.styleKey}-content`}>
                        <h2 className = {`mobile-${item.styleKey}-l-txt`}>{item.name}</h2>
                        <p className = {`mobile-${item.styleKey}-s-txt`}>{item.description}</p>
                        <Link className = "mobile-look-more-txt" href = {`/jobs/${item.name}`}>
                            look more
                        </Link>
                    </div>
                </motion.li>
            ))}
        </ul>
    )

}

MobileItem.propTypes = {
    group: PropTypes.array.isRequired,
}

export default memo(MobileItem);

