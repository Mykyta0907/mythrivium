"use client";


import {motion} from "framer-motion";
import Image from "next/image";
import {fadeUpCube} from "@/lib/animationVariables";
import firstPhoto from "@/public/images/gallery/monkey/monkey.png";
import secondPhoto from "@/public/images/gallery/bulldogs/bulldogs 4.png";
import './TableList.scss';

export default function TableList () {
    const items = [
        {
            id: 1,
            content: (
                <div className = "content-item">
                    <h1 className = "subheader-item">About us</h1>
                    <div className = "description-item">
                        <p className = "first-title-item">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat</p>
                    </div>
                </div>
            ),
            className: 'centralization-item-txt border-about__item about-us-item',
        },
        {
            id: 2,
            content: null,
            className: 'border-about__item',
        },
        {
            id: 3,
            content: <Image width = {200} height = {200} src = {firstPhoto} alt = "art"/>,
            className: 'border-about__item centralization-item-photo',
        },
        {
            id: 4,
            content: <Image width = {200} height = {200} src = {secondPhoto} alt = "art"/>,
            className: 'border-about__item photo-item centralization-item-photo',
        },
        {
            id: 5,
            content: (
                <div className = "content-item">
                    <h1 className = "subheader-item">Our team</h1>
                    <div className = "description-item">
                        <p className = "title-item">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat</p>
                    </div>
                </div>
            ),
            className: 'border-about__item our-team-item centralization-item-txt',
        },
        {
            id: 6,
            content: (
                <div className = "last-content-item">
                    <h1 className = "subheader-item">Our mission</h1>
                    <div className = "description-item">
                        <p className = "first-title-item">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat</p>
                    </div>
                </div>
            ),
            className: 'border-about__item our-mission-item centralization-item-txt',
        },
    ];

    return (
        <ul className = 'layout-about'>
            {items.map((item, i) => (
                <motion.li key = {item.id} className = {item.className} variants = {fadeUpCube} initial = "hidden"
                    animate = 'visible' custom = {i}>
                    {item.content}
                </motion.li>
            ))}
        </ul>
    )
}