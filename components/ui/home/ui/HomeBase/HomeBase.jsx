"use client"


import PropTypes from "prop-types";
import {memo, useCallback, useState} from "react";
import Header from "@/components/layout/Header/Header";
import BannerHome from "@/components/ui/home/ui/BannerHome/BannerHome";
import BaseFooter from "@/components/layout/Footer/BaseFooter/BaseFooter";
import NextPageButton from "@/components/shared/NextPageButton/NextPageButton";
import BannerContent from "@/components/ui/home/ui/BannerContent/BannerContent";
import WrapperAdaptive from "@/components/layout/WrapperAdaptive/WrapperAdaptive";
import ModalBar from "@/components/shared/ModalBar/ModalBar";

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
