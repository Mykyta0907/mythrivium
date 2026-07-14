"use client";


import FirstServiceList from "@/entities/service/FirstServiceList";
import SecondServiceList from "@/entities/service/SecondServiceList";
import Header from "@/widgets/header/Header";
import MobileBody from "@/widgets/service-list/MobileBody";
import ModalBar from "@/widgets/modal-bar/ModalBar";
import { useToggle } from "@/shared/hooks/useToggle";
import { ServiceData } from "@/shared/types/global";


interface ServicesMobileProps {
  firstSlicedData: ServiceData[];
  secondSlicedData: ServiceData[];
}

export default function ServicesMobile({
  firstSlicedData,
  secondSlicedData,
}: ServicesMobileProps)
{
  const { toggleModal, state } = useToggle();

  return (
      <>
        <Header toggleModal = {toggleModal} type = 'mobile' className = 'services-btn-next animated-component'/>
        <section className = 'services'>
          <MobileBody firstList = {<FirstServiceList data = {firstSlicedData}/>}
              secondList = {<SecondServiceList data = {secondSlicedData}/>}/>
        </section>
        {state && <ModalBar toggleModal = {toggleModal}/>}
      </>
  );
}