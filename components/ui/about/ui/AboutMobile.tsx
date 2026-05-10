"use client";


import Header from "@/components/ui/header/Header";
import Wrapper from "@/components/shared/wrapper/Wrapper";
import Accordion from "@/components/ui/accordion/AccordionBase";
import Footer from "@/components/ui/footer/Footer";
import ModalBar from "@/components/ui/modal-bar/ModalBar";
import { useToggle } from "@/hooks/useToggle";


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