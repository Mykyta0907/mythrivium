"use client";

import PopList from "@/features/job-popup/PopList";
import Description from "@/features/job-popup/DescriptionPop";
import Wrapper from "@/shared/ui/Wrapper";
import { slideDownStop } from "@/shared/styles/animationVariables";


interface PopUpDesktopProps {
  name: string;
  body: string;
  imagesArray: string[];
}

export default function PopUpDesktop({ name, body, imagesArray }: PopUpDesktopProps) {
  return (
      <Wrapper className = 'table-popUp'>
        <PopList classList = 'pop-list' variant = {slideDownStop} classPopItem = 'pop-item'
            imagesArray = {imagesArray}/>
        <Description version = 'desktop' classDescription = 'description' classBody = 'description-body'
            classFooter = 'description-footer' classBox = 'box-footer' classBtn = 'btn-style' name = {name}
            body = {body} classBoxLeft="" classBoxRight="" classBtnLeft="" classPrevTxt="" classNextTxt=""/>
      </Wrapper>
  );
}