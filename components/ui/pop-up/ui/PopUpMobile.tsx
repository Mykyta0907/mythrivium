"use client";

import DragAndScroll from "@/components/shared/drag-and-scroll/DragAndScroll";
import PopList from "@/components/ui/pop-up/widgets/PopList";
import Description from "@/components/ui/pop-up/layout/DescriptionPop";
import { animationLeftToRight } from "@/styles/animationVariables";
import Wrapper from "@/components/shared/wrapper/Wrapper";
import Button from "@/components/shared/button/Button";
import Container from "@/components/shared/container/Container";
import { useRouteToJobs } from "@/hooks/useRouteToJobs";


interface PopUpMobileProps {
  name: string;
  body: string;
  imagesArray: string[];
}

export default function PopUpMobile({
  name, body, imagesArray
}: PopUpMobileProps)
{
  const { routeToJobs } = useRouteToJobs();

  return (
      <Wrapper className = 'mobile-popUp'>
        <Container className = 'header-popUp'>
          <h2 className = 'mobile-description-name'>{name}</h2>
          <Button onClick = {routeToJobs} className = 'mobile-description-cross'>×</Button>
        </Container>
        <DragAndScroll type = 'pop-up'>
          <PopList classList = 'mobile-pop-list' classPopItem = 'mobile-pop-item' variant = {animationLeftToRight}
              imagesArray = {imagesArray}/>
        </DragAndScroll>
        <Description version = 'mobile' classBox = 'mobile-box-footer' classBoxLeft = 'btn-left-txt'
            classBoxRight = 'btn-right-txt' classBtnLeft = 'btn-left-txt' classDescription = 'mobile-description'
            classPrevTxt = 'prev-txt' classNextTxt = 'next-txt' classBtn = 'btn-style'
            classFooter = 'mobile-description-footer' classBody = 'mobile-description-body' body = {body}
            name = {name}/>
      </Wrapper>
  );
}