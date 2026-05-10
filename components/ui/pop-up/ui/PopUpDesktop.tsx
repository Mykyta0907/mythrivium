"use client";

import PopList from "@/components/ui/pop-up/widgets/PopList";
import Description from "@/components/ui/pop-up/layout/DescriptionPop";
import Wrapper from "@/components/shared/wrapper/Wrapper";
import { slideDownStop } from "@/styles/animationVariables";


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