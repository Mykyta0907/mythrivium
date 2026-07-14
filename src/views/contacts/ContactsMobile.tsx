"use client";


import Wrapper from "@/shared/ui/Wrapper";
import TableForm from "@/widgets/contact-form/TableForm";
import Header from "@/widgets/header/Header";
import BaseFooter from "@/widgets/footer/Footer";
import ModalBar from "@/widgets/modal-bar/ModalBar";
import { useToggle } from "@/shared/hooks/useToggle";


export default function ContactsMobile() {
  const { state, toggleModal } = useToggle();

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
        {state && <ModalBar toggleModal = {toggleModal}/>}
      </>
  );
}