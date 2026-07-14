import AboutDesktop from "@/components/ui/about/ui/AboutDesktop";
import AboutMobile from "@/components/ui/about/ui/AboutMobile";
import WrapperAdaptive from "@/components/shared/wrapper-adaptive/WrapperAdaptive";


export default function AboutBase () {
    return (
        <WrapperAdaptive size = {1200} mobileVersion = {<AboutMobile/>} desktopVersion = {<AboutDesktop/>}/>
    );
}