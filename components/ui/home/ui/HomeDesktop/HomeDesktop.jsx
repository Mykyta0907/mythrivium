import Header from "@/components/layout/Header/Header";
import BannerHome from "@/components/ui/home/ui/BannerHome/BannerHome";
import BannerContent from "@/components/ui/home/ui/BannerContent/BannerContent";
import BaseFooter from "@/components/layout/Footer/BaseFooter/BaseFooter";
import NextPageButton from "@/components/shared/NextPageButton/NextPageButton";

export default function HomeDesktop() {
    return (
        <>
            <Header type = "home"/>
            <BannerHome type = 'table'>
                <BannerContent/>
            </BannerHome>
            <BaseFooter>
                <NextPageButton type = 'default'/>
            </BaseFooter>
        </>
    )
}