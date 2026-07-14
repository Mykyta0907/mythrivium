import AboutDesktop from "@/views/about/AboutDesktop";
import AboutMobile from "@/views/about/AboutMobile";
import WrapperAdaptive from "@/shared/ui/WrapperAdaptive";


export default function AboutBase () {
    return (
        <WrapperAdaptive size = {1200} mobileVersion = {<AboutMobile/>} desktopVersion = {<AboutDesktop/>}/>
    );
}