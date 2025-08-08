"use client";


import PropTypes from 'prop-types';
import Image from "next/image";
import {memo} from "react";
import {firstList, secondList} from '../../model/lists';
import {slideDownStop} from "@/lib/animationVariables";
import {motion} from 'framer-motion';
import './ServicesLists.scss';

function ServicesLists ({nameList}) {

    switch (nameList.toLowerCase()) {

    case 'first':
        return (
            <ul className = 'services-list'>
                {firstList.map((item, i) => (
                    <motion.li key = {i} custom = {i} initial = "hidden" animate = "visible" variants = {slideDownStop}
                        className = {item.className || ''}>
                        {item.type === 'image' && (
                            <Image className = {item.imageClass || ''} src = {item.src} alt = "art"/>
                        )}
                        {item.type === 'text' && (
                            <div className = "item-container">
                                <h1 className = "item-l-txt">{item.title}</h1>
                                <div className = "item-content">
                                    {item.content.map((text, j) => (
                                        <p key = {j} className = "item-s-txt">{text}</p>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.li>
                ))}
            </ul>
        );

    case 'second':
        return (
            <ul className = 'services-list'>
                {secondList.map((item, i) => (
                    <motion.li key = {i} custom = {i} initial = "hidden" animate = "visible" variants = {slideDownStop}
                        className = {item.className || ''}>
                        {item.type === 'image' && (
                            <Image className = {item.imageClass} src = {item.src} alt = "art"/>
                        )}
                        {item.type === 'text' && (
                            <div className = "item-container">
                                <h1 className = "item-l-txt">{item.title}</h1>
                                <div className = "item-content">
                                    {item.content.map((text, j) => (
                                        <p key = {j} className = "item-s-txt">{text}</p>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.li>
                ))}
            </ul>
        );

    }
}

ServicesLists.propTypes = {
    nameList: PropTypes.string.isRequired,
}

export default memo(ServicesLists);