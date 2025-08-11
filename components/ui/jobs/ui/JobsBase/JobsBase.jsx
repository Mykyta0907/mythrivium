"use client";


import {memo} from "react";
import WrapperAdaptive from "@/components/layout/WrapperAdaptive/WrapperAdaptive";
import JobsDesktop from "@/components/ui/jobs/ui/JobsDesktop/JobsDesktop";
import JobsMobile from "@/components/ui/jobs/ui/JobsMobile/JobsMobile";
import PropTypes from "prop-types";

function JobsBase ({jobsData}) {
    const firstGroup = jobsData.slice(0, 2);
    const secondGroup = jobsData.slice(2, 4);
    const thirdGroup = jobsData.slice(4, 6);

    return (
        <WrapperAdaptive size = {1150} mobileVersion = {
            <JobsMobile  items = {jobsData}/>} desktopVersion = {
            <JobsDesktop firstGroup = {firstGroup} secondGroup = {secondGroup} thirdGroup = {thirdGroup}/>
        }/>
    )
}

JobsBase.propTypes = {
    jobsData: PropTypes.array.isRequired,
}

export default memo(JobsBase);