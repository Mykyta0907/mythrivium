import Header from "@/components/ui/header/Header";
import TableVer from "@/components/ui/jobs/layout/TableVer";
import TableItem from "@/components/ui/jobs/ui/TableItems";
import { JobData } from "@/types/global";


interface JobsDesktopProps {
  firstGroup: JobData[];
  secondGroup: JobData[];
  thirdGroup: JobData[];
}

export default function JobsDesktop({ firstGroup, secondGroup, thirdGroup }: JobsDesktopProps) {

  return (
      <>
        <Header type = 'default' className = 'services-btn-next animated-component'/>
        <TableVer firstSectionItems = {<TableItem group = {firstGroup}/>}
            secondSectionItems = {<TableItem group = {secondGroup}/>}
            thirdSectionItems = {<TableItem group = {thirdGroup}/>}/>
      </>
  );
}