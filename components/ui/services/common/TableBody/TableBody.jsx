"use client";

import PropTypes from 'prop-types';
import {motion} from "framer-motion";
import {animationHr} from "@/styles/animationVariables";
import './TableBody.scss';

export default function TableBody ({firstList, secondList}) {


    return (
        <div className = 'table-container-services'>
            <motion.hr custom = {0} initial = "hidden" animate = "visible" variants = {animationHr} className = "hr"/>
            {firstList}
            <motion.hr custom = {1} initial = "hidden" animate = "visible" variants = {animationHr} className = "hr"/>
            {secondList}
            <motion.hr custom = {2} initial = "hidden" animate = "visible" variants = {animationHr} className = "hr"/>
        </div>
    )
}

TableBody.propTypes = {
    firstList: PropTypes.node.isRequired,
    secondList: PropTypes.node.isRequired,
}


