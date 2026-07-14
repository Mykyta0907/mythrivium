"use client";


import { memo } from "react";
import WrapperAdaptive from "@/shared/ui/WrapperAdaptive";
import JobsDesktop from "@/views/jobs/JobsDesktop";
import JobsMobile from "@/views/jobs/JobsMobile";
import { JobData } from "@/shared/types/global";


function JobsBase({ jobsData }: { jobsData: JobData[] }) {
  const firstGroup = jobsData.slice(0, 2);
  const secondGroup = jobsData.slice(2, 4);
  const thirdGroup = jobsData.slice(4, 6);

  return (
      <WrapperAdaptive size = {1150} mobileVersion = {
        <JobsMobile items = {jobsData}/>} desktopVersion = {
        <JobsDesktop firstGroup = {firstGroup} secondGroup = {secondGroup} thirdGroup = {thirdGroup}/>
      }/>
  );
}


export default memo(JobsBase);