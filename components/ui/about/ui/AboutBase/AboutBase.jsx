import AboutDesktop from "@/components/ui/about/ui/AboutDesktop/AboutDesktop";
import AboutMobile from "@/components/ui/about/ui/AboutMobile/AboutMobile";
import WrapperAdaptive from "@/components/shared/WrapperAdaptive/WrapperAdaptive";


export default function AboutBase () {
    return (
        <WrapperAdaptive size = {1200} mobileVersion = {<AboutMobile/>} desktopVersion = {<AboutDesktop/>}/>
    )
}