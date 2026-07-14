"use client";

import Header from "@/widgets/header/Header";
import BannerHome from "@/widgets/banner-home/BannerHome";
import BaseFooter from "@/widgets/footer/Footer";
import NextPageButton from "@/features/page-navigation/NextPageButton";
import BannerContent from "@/widgets/banner-home/BannerContent";
import WrapperAdaptive from "@/shared/ui/WrapperAdaptive";
import ModalBar from "@/widgets/modal-bar/ModalBar";
import { useToggle } from "@/shared/hooks/useToggle";
import { HomeData } from "@/shared/types/global";


export default function HomeBase({ dataHome }: { dataHome: HomeData[] }) {
  const { toggleModal, state } = useToggle();

  return (
      <>
        <WrapperAdaptive size={ 1250 } mobileVersion={ <Header toggleModal={ toggleModal } type="mobile"/> }
                         desktopVersion={ <Header type="default"/> }/>
        <BannerHome>
          <BannerContent dataHome={ dataHome }/>
        </BannerHome>
        <BaseFooter>
          <NextPageButton type="default"/>
        </BaseFooter>
        { state && <ModalBar toggleModal={ toggleModal }/> }
      </>
  );
}


