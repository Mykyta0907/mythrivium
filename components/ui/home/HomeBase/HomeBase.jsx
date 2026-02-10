"use client";

import PropTypes from "prop-types";
import Header from "@/components/ui/header/Header";
import BannerHome from "@/components/ui/home/BannerHome/BannerHome";
import BaseFooter from "@/components/ui/footer/BaseFooter";
import NextPageButton from "@/components/shared/next-page-button/NextPageButton";
import BannerContent from "@/components/ui/home/BannerContent/BannerContent";
import WrapperAdaptive from "@/components/shared/wrapper-adaptive/WrapperAdaptive";
import ModalBar from "@/components/ui/modal-bar/ModalBar";
import { useToggle } from "@/hooks/useToggle";


export default function HomeBase({ dataHome }) {
  const { toggleModal, state } = useToggle();

  return (
      <>
        <WrapperAdaptive size = {1250} mobileVersion = {<Header toggleModal = {toggleModal} type = 'mobile'/>}
            desktopVersion = {<Header type = 'default'/>}/>
        <BannerHome>
          <BannerContent dataHome = {dataHome}/>
        </BannerHome>
        <BaseFooter>
          <NextPageButton type = 'default'/>
        </BaseFooter>
        {state && <ModalBar toggleModal = {toggleModal}/>}
      </>
  );
}

HomeBase.propTypes = {
  dataHome: PropTypes.array.isRequired,
};

