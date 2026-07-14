"use client";


import Header from "@/widgets/header/Header";
import Wrapper from "@/shared/ui/Wrapper";
import Accordion from "@/features/accordion/AccordionBase";
import Footer from "@/widgets/footer/Footer";
import ModalBar from "@/widgets/modal-bar/ModalBar";
import { useToggle } from "@/shared/hooks/useToggle";


export default function AboutMobile() {
  const { toggleModal, state } = useToggle();

  return (
      <>
        <Header toggleModal={ toggleModal } type="mobile" className="services-btn-next animated-component"/>
        <Wrapper className="mobile-about">
          <Accordion/>
        </Wrapper>
        <Footer/>
        { state && <ModalBar toggleModal={ toggleModal }/> }
      </>
  );
}