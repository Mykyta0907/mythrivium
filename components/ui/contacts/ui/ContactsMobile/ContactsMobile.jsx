"use client";


import Wrapper from "@/components/shared/wrapper/Wrapper";
import TableForm from "@/components/ui/contacts/features/TableForm/TableForm";
import Header from "@/components/ui/header/Header";
import BaseFooter from "@/components/ui/footer/BaseFooter";
import ModalBar from "@/components/ui/modal-bar/ModalBar";
import {useCallback, useState} from "react";


export default function ContactsMobile () {
    const [open, setOpen] = useState(false);
    const toggleModal = useCallback(() => setOpen(prev => !prev), []);

    return (
        <>
            <Header toggleModal = {toggleModal} type = 'mobile'/>
            <Wrapper className = 'mobile-contacts'>
                <div className = 'mobile-form-header'>
                    <h1 className = 'form-txt'>Write to us</h1>
                    <p className = 'form-txt'>We are a studio that develops and creates digital art.</p>
                </div>
                <TableForm/>
            </Wrapper>
            <BaseFooter/>
            {open && <ModalBar toggleModal = {toggleModal}/>}
        </>
    )
}