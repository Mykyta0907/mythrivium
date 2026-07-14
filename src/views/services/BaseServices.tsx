import WrapperAdaptive from "@/shared/ui/WrapperAdaptive";
import ServicesDesktop from "@/views/services/ServicesDesktop";
import ServicesMobile from "@/views/services/ServicesMobile";
import { ServiceData } from "@/shared/types/global";


export default function BaseServices({ servicesData }: { servicesData: ServiceData[] }) {
  const firstSlicedData = servicesData.slice(0, 4);
  const secondSlicedData = servicesData.slice(4, 8);

  return (
      <WrapperAdaptive size = {800}
          mobileVersion = {<ServicesMobile firstSlicedData = {firstSlicedData} secondSlicedData = {secondSlicedData}/>}
          desktopVersion = {<ServicesDesktop firstSlicedData = {firstSlicedData}
              secondSlicedData = {secondSlicedData}/>}/>
  );
}

