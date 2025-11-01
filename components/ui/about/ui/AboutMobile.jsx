"use client";


import Header from "@/components/ui/header/Header";
import Wrapper from '@/components/shared/wrapper/Wrapper'
import Accordion from "@/components/ui/accordion/AccordionBase";
import BaseFooter from "@/components/ui/footer/BaseFooter";
import {useCallback, useState} from "react";
import ModalBar from "@/components/ui/modal-bar/ModalBar";

export default function AboutMobile () {
    const [open, setOpen] = useState(false);
    const toggleModal = useCallback(() => setOpen(prev => !prev), []);

    return (
        <>
            <Header toggleModal = {toggleModal} type = 'mobile' className = 'services-btn-next animated-component'/>
            <Wrapper className = 'mobile-about'>
                <Accordion/>
            </Wrapper>
            <BaseFooter/>
            {open && <ModalBar toggleModal = {toggleModal}/>}
        </>
    )
}