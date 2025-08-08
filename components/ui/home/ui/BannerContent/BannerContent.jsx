"use client"

import {memo} from "react";
import Image from "next/image";
import FirstPhoto from "@/public/images/home/c9a7ee26477b6c6afa695c001d961ef809a0a621.png";
import SecondPhoto from "@/public/images/home/c4d2a139f0330a281c87eb9cfe115f36f0d00f97.png";
import ThirdPhoto from "@/public/images/home/f66847689ba063b26c32c9c5592253e2925355f7.png";
import './BannerContent.scss';

 function BannerContent () {

    console.log('BannerContent render');

    return (
        <>
            <div className = 'marquee-nft-txt marquee-container'>
                <div className = 'marquee-track'>
                    <div className = 'marquee-content'>
                        <h1 className = 'marquee-txt'>
                            NFT STUDIO ART
                            NFT STUDIO ART
                            NFT STUDIO ART
                            NFT STUDIO ART
                        </h1>
                    </div>
                </div>
            </div>
            <div className = 'marquee-container gallery-arts'>
                <div className = 'marquee-track'>
                    <div className = 'marquee-content additional-track'>
                        <Image className = "photo-art" alt = 'photo' src = {FirstPhoto}/>
                        <Image className = "photo-art" alt = 'photo' src = {SecondPhoto}/>
                        <Image className = "photo-art" alt = 'photo' src = {ThirdPhoto}/>
                        <Image className = "photo-art" alt = 'photo' src = {FirstPhoto}/>
                        <Image className = "photo-art" alt = 'photo' src = {SecondPhoto}/>
                        <Image className = "photo-art" alt = 'photo' src = {ThirdPhoto}/>
                    </div>
                </div>
            </div>
        </>
    )
}


export default memo(BannerContent);

