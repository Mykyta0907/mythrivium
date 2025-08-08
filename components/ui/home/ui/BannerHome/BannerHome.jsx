"use client";


import PropTypes from 'prop-types';
import {memo, useEffect, useState} from "react";
import {motion} from 'framer-motion';
import {animationLeftToRight} from "@/lib/animationVariables";
import './BannerHome.scss';

function BannerHome ({children,type}) {
    const [startBanner, setStartBanner] = useState(false);

    console.log('BannerHome render');

    useEffect(() => {
        const bannerTimer = setTimeout(() => {
            setStartBanner(true);
        }, 700);

        return () => clearTimeout(bannerTimer);
    }, []);

    switch (type.toLowerCase()) {

    case 'table':
        return (
            <motion.aside initial = "hidden" animate = {startBanner ? "visible" : "hidden"}
                variants = {animationLeftToRight} className = 'home-content'>
                <div className = 'header-box-line box-line'>
                    <hr className = "line-1 line"/>
                    <hr className = "line-1 line"/>
                    <hr className = "line-1 line"/>
                </div>
                {children}
                <div className = 'footer-box-line box-line'>
                    <hr className = "line-2 line"/>
                    <hr className = "line-2 line"/>
                    <hr className = "line-2 line"/>
                </div>
            </motion.aside>
        )

    case 'mobile':
        return (
            <motion.aside initial = "hidden" animate = {startBanner ? "visible" : "hidden"}
                variants = {animationLeftToRight} className = 'home-content'>
                <div className = 'header-box-line box-line'>
                    <hr className = "line-1 line"/>
                    <hr className = "line-1 line"/>
                </div>
                {children}
                <div className = 'footer-box-line box-line'>
                    <hr className = "line-2 line"/>
                    <hr className = "line-2 line"/>
                </div>
            </motion.aside>
        )

    default:
        return null;
    }
}

BannerHome.propTypes = {
    children: PropTypes.node.isRequired,
    type: PropTypes.string.isRequired,
}

export default memo(BannerHome);