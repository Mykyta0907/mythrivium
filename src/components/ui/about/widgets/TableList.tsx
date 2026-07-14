"use client";


import {motion} from "framer-motion";
import {fadeUpCube} from "@/styles/animationVariables";
import List from "@/components/shared/list/List";
import {items} from "@/constants/constants";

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