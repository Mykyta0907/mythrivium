"use client";


import Header from "@/components/ui/header/Header";
import MobileVer from "@/components/ui/jobs/layout/MobileVer";
import DragAndScroll from "@/components/shared/drag-and-scroll/DragAndScroll";
import MobileItem from "@/components/ui/jobs/ui/MobileItems";
import PropTypes from "prop-types";
import ModalBar from "@/components/ui/modal-bar/ModalBar";
import {useCallback, useState} from "react";

export default function JobsMobile ({items}) {
    const [open, setOpen] = useState(false);
    const toggleModal = useCallback(() => setOpen(prev => !prev), []);

    return (
        <>
            <Header toggleModal = {toggleModal} type = 'mobile' className = 'services-btn-next animated-component'/>
            <MobileVer>
                <DragAndScroll type = 'jobs'>
                    <MobileItem group = {items}/>
                </DragAndScroll>
            </MobileVer>
            {open && <ModalBar toggleModal = {toggleModal}/>}
        </>
    )
}

JobsMobile.propTypes = {
    items: PropTypes.array.isRequired
}