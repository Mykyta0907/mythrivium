"use client";


import Header from "@/components/ui/header/Header";
import MobileVer from "@/components/ui/jobs/layout/MobileVer";
import DragAndScroll from "@/components/shared/drag-and-scroll/DragAndScroll";
import MobileItem from "@/components/ui/jobs/ui/MobileItems";
import PropTypes from "prop-types";
import ModalBar from "@/components/ui/modal-bar/ModalBar";
import { useToggle } from "@/hooks/useToggle";


export default function JobsMobile({ items }) {
  const { state, toggleModal } = useToggle();

  return (
      <>
        <Header toggleModal = {toggleModal} type = 'mobile' className = 'services-btn-next animated-component'/>
        <MobileVer>
          <DragAndScroll type = 'jobs'>
            <MobileItem group = {items}/>
          </DragAndScroll>
        </MobileVer>
        {state && <ModalBar toggleModal = {toggleModal}/>}
      </>
  );
}

JobsMobile.propTypes = {
  items: PropTypes.array.isRequired,
};