"use client"

import PropTypes from "prop-types";
import {memo, useState} from "react";
import Image from "next/image";
import './BannerContent.scss';

function BannerContent ({dataHome}) {

    const [items, setItems] = useState(dataHome);


    return (
        <>
            <div className = 'marquee-nft-txt marquee-container'>
                <div className = 'marquee-track'>
                    <div className = 'marquee-content'>
                        <h1 className = 'marquee-txt'>
                            NFT STUDIO ART
                            NFT STUDIO ART
                            NFT STUDIO ART
                            NFT STUDIO ART </h1>
                    </div>
                </div>
            </div>
            <div className = 'marquee-container gallery-arts'>
                <div className = 'marquee-track'>
                    <ul className = 'marquee-content additional-track'>
                        {items.map((item) => {
                            return (
                                <li key = {item._id}>
                                    <Image width = {500} height = {500} className = "photo-art" alt = 'photo'
                                        src = {item.image}/>
                                </li>
                            )
                        })}
                        {items.map((item) => {
                            return (
                                <li key = {item._id}>
                                    <Image width = {500} height = {500} className = "photo-art" alt = 'photo'
                                        src = {item.image}/>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </>
    )
}


BannerContent.propTypes = {
    dataHome: PropTypes.array.isRequired,
}

export default memo(BannerContent);

