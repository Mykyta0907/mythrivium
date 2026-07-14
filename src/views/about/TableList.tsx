"use client";


import {motion} from "framer-motion";
import {fadeUpCube} from "@/shared/styles/animationVariables";
import List from "@/shared/ui/List";
import {items} from "@/shared/config/constants";

export default function TableList () {
    return (
        <List className = 'layout-about'>
            {items.map((item, i) => (
                <motion.li key = {item.id} className = {item.className} variants = {fadeUpCube} initial = "hidden"
                    animate = 'visible' custom = {i}>
                    {item.content}
                </motion.li>
            ))}
        </List>
    );
}