"use client";

import DragAndScroll from "@/features/drag-and-scroll/DragAndScroll";
import PopList from "@/features/job-popup/PopList";
import Description from "@/features/job-popup/DescriptionPop";
import { animationLeftToRight } from "@/shared/styles/animationVariables";
import Wrapper from "@/shared/ui/Wrapper";
import Button from "@/shared/ui/Button";
import Container from "@/shared/ui/Container";
import { useRouteToJobs } from "@/shared/hooks/useRouteToJobs";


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