import WrapperAdaptive from "@/components/shared/WrapperAdaptive/WrapperAdaptive";
import HomeMobile from "@/components/ui/home/ui/HomeMobile/HomeMobile";
import HomeDesktop from "@/components/ui/home/ui/HomeDesktop/HomeDesktop";


export default function HomeBase () {
    return (
        <WrapperAdaptive size = '800' mobileVersion = {<HomeMobile/>}
            desktopVersion = {<HomeDesktop/>}/>
    )
}