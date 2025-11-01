"use client";


import PropTypes from 'prop-types';
import {memo} from "react";
import {motion} from 'framer-motion';
import {animationLeftToRight} from "@/styles/animationVariables";
import './BannerHome.scss';

function BannerHome ({children}) {
    return (
        <motion.aside initial = "hidden" animate = "visible" variants = {animationLeftToRight}
            className = 'home-content'>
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
}

BannerHome.propTypes = {
    children: PropTypes.node.isRequired,
}

export default memo(BannerHome);