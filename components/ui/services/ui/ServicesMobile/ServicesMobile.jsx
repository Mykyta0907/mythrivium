"use client";


import ServicesLists from "@/components/ui/services/widgets/ServicesLists/ServicesLists";
import Header from "@/components/layout/Header/Header";
import MobileBody from "@/components/ui/services/common/MobileBody/MobileBody";
import ModalBar from "@/components/shared/ModalBar/ModalBar";
import {useCallback, useState} from "react";

export default function ServicesMobile () {
    const [open, setOpen] = useState(false);
    const toggleModal = useCallback(() => setOpen(prev => !prev), []);

    return (
        <>
            <Header toggleModal = {toggleModal} type = 'mobile' className = 'services-btn-next animated-component'/>
            <section className = 'services'>
                <MobileBody firstList = {<ServicesLists nameList = 'first'/>}
                    secondList = {<ServicesLists nameList = 'second'/>}/>
            </section>
            {open && <ModalBar toggleModal = {toggleModal}/>}
        </>
    )
}