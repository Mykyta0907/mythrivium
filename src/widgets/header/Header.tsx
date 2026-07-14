"use client";

import type { HeaderProps } from "@/shared/types/components";
import { usePathname } from "next/navigation";
import { memo, useCallback } from "react";
import { pages } from "@/shared/config/constants";
import { usePagesNavigation } from "@/shared/hooks/usePagesNavigation";
import RotableHeader from "@/widgets/header/RotableHeader";
import DefaultHeader from "@/widgets/header/DefaultHeader";
import MobileHeader from "@/widgets/header/MobileHeader";
import "./Header.scss";
import ModalHeader from "@/widgets/header/ModalHeader";


function Header({ type = "default", className, classNameSvg, toggleModal }: Partial<HeaderProps>) {
  const location = usePathname();
  const home = pages[0];
  const {
    handlePrev,
    handleNext,
  } = usePagesNavigation();
  const isActive = useCallback( (path: string) => location === path, [location] );

  switch (type.toLowerCase()) {

    case "default":
      return <DefaultHeader href={ home } isActive={ isActive }/>;

    case "rotable":
      return <RotableHeader className={ className } classNameSvg={ classNameSvg } isActive={ isActive }/>;

    case "mobile":
      return <MobileHeader handleNext={ handleNext } handlePrev={ handlePrev } toggleModal={ toggleModal }
                           href={ home }/>;

    case "modal":
      return <ModalHeader isActive={ isActive } href={ home }/>;

    default:
      return null;
  }
}


export default memo( Header );