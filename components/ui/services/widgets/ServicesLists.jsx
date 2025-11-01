"use client";


import PropTypes from 'prop-types';
import Image from "next/image";
import {memo} from "react";
import List from '@/components/shared/list/List';
import {firstList, secondList} from '@/constants/constants';
import {slideDownStop} from "@/styles/animationVariables";
import {motion} from 'framer-motion';

function ServicesLists ({nameList}) {
    switch (nameList.toLowerCase()) {

    case 'first':
        return (
            <List className = 'services-list'>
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
            </List>
        );

    case 'second':
        return (
            <List className = 'services-list'>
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
            </List>
        );

    }
}

ServicesLists.propTypes = {
    nameList: PropTypes.string.isRequired,
}

export default memo(ServicesLists);