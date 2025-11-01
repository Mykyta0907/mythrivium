import WrapperAdaptive from "@/components/shared/wrapper-adaptive/WrapperAdaptive";
import ServicesDesktop from "@/components/ui/services/ui/ServicesDesktop/ServicesDesktop";
import ServicesMobile from "@/components/ui/services/ui/ServicesMobile/ServicesMobile";

export default function BaseServices () {

    return (
        <WrapperAdaptive size = {800} mobileVersion = {<ServicesMobile/>}
            desktopVersion = {<ServicesDesktop/>}/>
    )
}

