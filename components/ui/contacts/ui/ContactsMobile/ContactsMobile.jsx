"use client";


import Header from "@/components/layout/Header/Header";
import WrapperMobile from "@/components/ui/contacts/common/WrapperMobile/WrapperMobile";
import TableForm from "@/components/ui/contacts/ui/TableForm/TableForm";
import BaseFooter from "@/components/layout/Footer/BaseFooter/BaseFooter";
import ModalBar from "@/components/shared/ModalBar/ModalBar";
import {useCallback, useState} from "react";


export default function ContactsMobile () {
    const [open, setOpen] = useState(false);
    const toggleModal = useCallback(() => setOpen(prev => !prev), []);

    return (
        <>
            <Header toggleModal = {toggleModal} type = 'mobile'/>
            <WrapperMobile>
                <TableForm/>
            </WrapperMobile>
            <BaseFooter/>
            {open && <ModalBar toggleModal = {toggleModal}/>}
        </>
    )
}