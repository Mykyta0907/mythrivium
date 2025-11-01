"use client";

import PropTypes from 'prop-types';
import {memo} from "react";
import {slideRightSide} from "@/styles/animationVariables"
import {motion} from "framer-motion";
import Image from "next/image";
import Link from "next/link";

function TableItems ({group}) {

    return (
        <>
            {group.map((item, i) => (
                <motion.div key = {item.id} className = {`${item.styleKey}-item`} variants = {slideRightSide}
                    initial = "hidden" animate = "visible" custom = {i}>
                    <Image width = {240} height = {240} alt = "jobs-art" src = {item.image}/>
                    <div className = {`${item.styleKey}-content`}>
                        <h2 className = {`${item.styleKey}-l-txt`}>{item.name}</h2>
                        <p className = {`${item.styleKey}-s-txt`}>{item.description}</p>
                        <Link className = "look-more-txt" href = {`/jobs/${item.name}`}>
                            look more
                        </Link>
                    </div>
                </motion.div>
            ))}
        </>
    )
}

TableItems.propTypes = {
    group: PropTypes.array.isRequired,
}

export default memo(TableItems);