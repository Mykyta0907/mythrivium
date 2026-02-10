"use client";

import { usePopNavigation } from "@/hooks/usePopNavigation";
import { useRouteToJobs } from "@/hooks/useRouteToJobs";
import SocialList from "@/components/shared/social-list/SocialList";
import { getNextPage, getPrevPage } from "@/helper/getPages";
import PropTypes from "prop-types";
import { memo } from "react";
import Container from "@/components/shared/container/Container";
import Button from "@/components/shared/button/Button";
import clsx from "clsx";
import "./Description.scss";


function DescriptionTable({
  name,
  body,
  version,
  classDescription,
  classBody,
  classFooter,
  classBox,
  classBoxLeft,
  classBoxRight,
  classBtn,
  classBtnLeft,
  classPrevTxt,
  classNextTxt,
}) {
  const {
    handlePrev,
    getPath,
    handleNext,
  } = usePopNavigation();
  const { routeToJobs } = useRouteToJobs();


  return (
      <article className = {classDescription}>
        {version === "desktop"
            ?
            <>
              <h2 className = 'description-name'>{name}</h2>
              <Button onClick = {routeToJobs} className = 'description-cross'>×</Button>
            </>
            :
            null
        }
        <p className = {classBody}>{body}</p>
        <SocialList type = 'rotated'/>
        <Container className = {classFooter}>
          <Container className = {clsx(classBox, version !== "desktop" && classBoxLeft)}>
            <Button onClick = {handlePrev} className = {clsx(classBtn, version !== "desktop" && classBtnLeft)}>
              prev
            </Button>
            <strong className = {clsx(version !== "desktop" && classPrevTxt)}>{getPrevPage(getPath)}</strong>
          </Container>
          <Container className = {version === "desktop" ? classBox : `${classBox} ${classBoxRight}`}>
            <Button onClick = {handleNext} className = 'btn-style'>next</Button>
            <strong className ={clsx(version !== "desktop" && classNextTxt)}>{getNextPage(getPath)}</strong>
          </Container>
        </Container>
      </article>
  );
}

DescriptionTable.propTypes = {
  name: PropTypes.string,
  body: PropTypes.string,
  version: PropTypes.string.isRequired,
  classDescription: PropTypes.string.isRequired,
  classBody: PropTypes.string.isRequired,
  classFooter: PropTypes.string.isRequired,
  classBox: PropTypes.string,
  classBoxLeft: PropTypes.string,
  classBoxRight: PropTypes.string,
  classBtn: PropTypes.string.isRequired,
  classBtnLeft: PropTypes.string,
  classPrevTxt: PropTypes.string,
  classNextTxt: PropTypes.string,
};

export default memo(DescriptionTable);