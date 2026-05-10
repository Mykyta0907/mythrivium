import WrapperAdaptive from "@/components/shared/wrapper-adaptive/WrapperAdaptive";
import ServicesDesktop from "@/components/ui/services/ui/ServicesDesktop/ServicesDesktop";
import ServicesMobile from "@/components/ui/services/ui/ServicesMobile/ServicesMobile";
import { ServiceData } from "@/types/global";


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

