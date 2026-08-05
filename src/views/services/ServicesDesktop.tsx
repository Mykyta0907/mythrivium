import Header from "@/widgets/header/Header";
import ServiceList from "@/entities/service/ServiceList";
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
        <TableBody firstList = {<ServiceList data = {firstSlicedData} imageSize = {200}/>}
            secondList = {<ServiceList data = {secondSlicedData} imageSize = {400}/>}/>
        <Header type = 'rotable' className = 'services-btn-next animated-component'/>
      </section>
  );
}