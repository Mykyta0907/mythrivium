"use client";


import {motion} from 'framer-motion';
import {animationRightToLeft} from "@/lib/animationVariables";
import './WrapperFooter.scss';

export default function WrapperFooter ({children}) {
    return (
        <footer className = "f-home">
            {children}
            <motion.h3 variants={animationRightToLeft} initial="hidden"
                animate="visible" className = 'f-side-txt'>
                We are a studio that develops and creates digital art. </motion.h3>
        </footer>
    )
}