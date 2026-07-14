"use client";


import {motion} from "framer-motion";
import {socialIcons} from "@/shared/config/constants";
import {slideDownStop} from "@/shared/styles/animationVariables";
import "./BannerTable.scss";

export default function BannerTable () {
    return (
        <aside className = "table-banner-social">
            {socialIcons.map((icon, index) => (
                <motion.div key = {index} custom = {index} initial = "hidden" animate = "visible"
                    variants = {slideDownStop}>
                    {icon}
                </motion.div>
            ))}
        </aside>
    );
}

