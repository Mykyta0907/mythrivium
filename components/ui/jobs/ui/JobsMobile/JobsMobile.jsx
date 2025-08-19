"use client";


import Header from "@/components/layout/Header/Header";
import WrapperMobile from "@/components/ui/jobs/common/WrapperMobile/WrapperMobile";
import DragAndScroll from "@/components/shared/DragAndScroll/DragAndScroll";
import MobileItem from "@/components/ui/jobs/widgets/MobileItem/MobileItem";
import PropTypes from "prop-types";
import ModalBar from "@/components/shared/ModalBar/ModalBar";
import {useCallback, useState} from "react";

export default function JobsMobile ({items}) {
    const [open, setOpen] = useState(false);
    const toggleModal = useCallback(() => setOpen(prev => !prev), []);

    return (
        <>
            <Header toggleModal = {toggleModal} type = 'mobile' className = 'services-btn-next animated-component'/>
            <WrapperMobile>
                <DragAndScroll type = 'jobs'>
                    <MobileItem group = {items}/>
                </DragAndScroll>
            </WrapperMobile>
            {open && <ModalBar toggleModal = {toggleModal}/>}
        </>
    )
}

JobsMobile.propTypes = {
    items: PropTypes.array.isRequired
}