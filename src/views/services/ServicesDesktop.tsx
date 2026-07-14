import Header from "@/widgets/header/Header";
import FirstServiceList from "@/entities/service/FirstServiceList";
import SecondServiceList from "@/entities/service/SecondServiceList";
import TableBody from "@/widgets/service-list/TableBody";
import { ServiceData } from "@/shared/types/global";
import "./ServicesDesktop.scss";


interface ServicesDesktopProps {
  firstSlicedData: ServiceData[];
  secondSlicedData: ServiceData[];
}

export default function ServicesDesktop({
  firstSlicedData,
  secondSlicedData,
}: ServicesDesktopProps)
{
  return (
      <section className = 'services'>
        <TableBody firstList = {<FirstServiceList data = {firstSlicedData}/>}
            secondList = {<SecondServiceList data = {secondSlicedData}/>}/>
        <Header type = 'rotable' className = 'services-btn-next animated-component'/>
      </section>
  );
}