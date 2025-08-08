"use client";

import PropTypes from 'prop-types';
import {motion} from "framer-motion";
import {animationHr} from "@/lib/animationVariables";
import {useEffect, useState, memo} from "react";
import './TableBody.scss';

function TableBody ({firstList, secondList}) {
    const [startHr, setStartHr] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setStartHr(true);
        }, 500);

        return () => {
            clearTimeout(timer);
        };
    }, []);

    return (
        <div className = 'table-container-services'>
            <motion.hr custom = {0} initial = "hidden" animate = {startHr ? "visible" : "hidden"}
                variants = {animationHr} className = "hr"/>
            {firstList}
            <motion.hr custom = {1} initial = "hidden" animate = {startHr ? "visible" : "hidden"}
                variants = {animationHr} className = "hr"/>
            {secondList}
            <motion.hr custom = {2} initial = "hidden" animate = {startHr ? "visible" : "hidden"}
                variants = {animationHr} className = "hr"/>
        </div>
    )
}

TableBody.propTypes = {
    firstList: PropTypes.node.isRequired,
    secondList: PropTypes.node.isRequired,
}


export default memo(TableBody);