import Header from "@/components/layout/Header/Header";
import BannerHome from "@/components/ui/home/ui/BannerHome/BannerHome";
import BannerContent from "@/components/ui/home/ui/BannerContent/BannerContent";
import BaseFooter from "@/components/layout/Footer/BaseFooter/BaseFooter";


export default function HomeMobile() {
    return (
        <>
            <Header type = "mobile"/>
            <BannerHome type = 'mobile'>
                <BannerContent/>
            </BannerHome>
            <BaseFooter/>
        </>
    )
}