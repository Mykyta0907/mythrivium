"use client";


import PropTypes from "prop-types";
import { usePathname } from "next/navigation";
import { memo, useCallback } from "react";
import { pages } from "@/constants/constants";
import { usePagesNavigation } from "@/hooks/usePagesNavigation";
import RotableHeader from "@/components/ui/header/ui/RotableHeader";
import DefaultHeader from "@/components/ui/header/ui/DefaultHeader";
import MobileHeader from "@/components/ui/header/ui/MobileHeader";
import "./Header.scss";
import ModalHeader from "@/components/ui/header/ui/ModalHeader";


function Header({ type = "default", className, classNameSvg, toggleModal }) {
  const location = usePathname();
  const home = pages[0];
  const {
    handlePrev,
    handleNext,
  } = usePagesNavigation();
  const isActive = useCallback((path) => location === path, [location]);

  switch (type.toLowerCase()) {

    case "default":
      return <DefaultHeader href = {home} isActive = {isActive}/>;

    case "rotable":
      return <RotableHeader className = {className} classNameSvg = {classNameSvg} isActive = {isActive}/>;

    case "mobile":
      return <MobileHeader handleNext = {handleNext} handlePrev = {handlePrev} toggleModal = {toggleModal}
          href = {home}/>;

    case "modal":
      return <ModalHeader isActive={isActive} href = {home}/>;

    default:
      return null;
  }
}

Header.propTypes = {
  type: PropTypes.string,
  className: PropTypes.string,
  classNameSvg: PropTypes.string,
  toggleModal: PropTypes.func,
};

export default memo(Header);