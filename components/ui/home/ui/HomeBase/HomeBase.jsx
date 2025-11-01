"use client"


import PropTypes from "prop-types";
import {memo, useCallback, useState} from "react";
import Header from "@/components/ui/header/Header";
import BannerHome from "@/components/ui/home/ui/BannerHome/BannerHome";
import BaseFooter from "@/components/ui/footer/BaseFooter";
import NextPageButton from "@/components/ui/next-page-button/NextPageButton";
import BannerContent from "@/components/ui/home/ui/BannerContent/BannerContent";
import WrapperAdaptive from "@/components/shared/wrapper-adaptive/WrapperAdaptive";
import ModalBar from "@/components/ui/modal-bar/ModalBar";

function HomeBase ({dataHome}) {
    const [open, setOpen] = useState(false);
    const toggleModal = useCallback(() => setOpen(prev => !prev), []);

    return (
        <>
            <WrapperAdaptive size = {1250} mobileVersion = {<Header toggleModal = {toggleModal} type = "mobile"/>}
                desktopVersion = {<Header type = "default"/>}/>
            <BannerHome>
                <BannerContent dataHome = {dataHome}/>
            </BannerHome>
            <BaseFooter>
                <NextPageButton type = 'default'/>
            </BaseFooter>
            {open && <ModalBar toggleModal = {toggleModal}/>}
        </>
    )
}

HomeBase.propTypes = {
    dataHome: PropTypes.array.isRequired,
}

export default memo(HomeBase)
