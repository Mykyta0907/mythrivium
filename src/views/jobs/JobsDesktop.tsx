import Header from "@/widgets/header/Header";
import TableVer from "@/entities/job/TableVer";
import TableItem from "@/entities/job/TableItems";
import { JobData } from "@/shared/types/global";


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