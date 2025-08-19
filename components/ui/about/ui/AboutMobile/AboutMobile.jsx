"use client";


import Header from "@/components/layout/Header/Header";
import WrapperMobile from "@/components/ui/about/common/WrapperMobile/WrapperMobile";
import Accordion from "@/components/shared/Accordion/AccordionBase/AccordionBase";
import BaseFooter from "@/components/layout/Footer/BaseFooter/BaseFooter";
import {useCallback, useState} from "react";
import ModalBar from "@/components/shared/ModalBar/ModalBar";


export default function AboutMobile () {
    const [open, setOpen] = useState(false);
    const toggleModal = useCallback(() => setOpen(prev => !prev), []);

    return (
        <>
            <Header toggleModal = {toggleModal} type = 'mobile' className = 'services-btn-next animated-component'/>
            <WrapperMobile>
                <Accordion/>
            </WrapperMobile>
            <BaseFooter/>
            {open && <ModalBar toggleModal = {toggleModal}/>}
        </>
    )
}