"use client";


import FirstServiceList from "@/components/ui/services/widgets/FirstServiceList";
import SecondServiceList from "@/components/ui/services/widgets/SecondServiceList";
import Header from "@/components/ui/header/Header";
import MobileBody from "@/components/ui/services/common/MobileBody/MobileBody";
import ModalBar from "@/components/ui/modal-bar/ModalBar";
import { useToggle } from "@/hooks/useToggle";
import { ServiceData } from "@/types/global";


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