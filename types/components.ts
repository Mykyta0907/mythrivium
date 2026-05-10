import type { ReactNode } from "react";


type HeaderProps = {
  className: string;
  classNameSvg?: string;
  toggleModal: () => void;
  type: string;
}

type FooterProps = {
  children: ReactNode
  type?: string;
}

type WrapperFooterProps = {
  children: ReactNode;
  type?: string;
}
type AccordionItemProps = {
  title: string;
  content: string;
  custom: number;
}


export type { HeaderProps, FooterProps, WrapperFooterProps, AccordionItemProps };