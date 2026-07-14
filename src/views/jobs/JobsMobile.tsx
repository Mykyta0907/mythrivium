"use client";


import Header from "@/widgets/header/Header";
import MobileVer from "@/entities/job/MobileVer";
import DragAndScroll from "@/features/drag-and-scroll/DragAndScroll";
import MobileItem from "@/entities/job/MobileItems";
import ModalBar from "@/widgets/modal-bar/ModalBar";
import { useToggle } from "@/shared/hooks/useToggle";
import { JobData } from "@/shared/types/global";


export default function JobsMobile({ items }: { items: JobData[] }) {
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