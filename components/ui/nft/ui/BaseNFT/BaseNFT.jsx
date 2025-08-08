import WrapperAdaptive from "@/components/shared/WrapperAdaptive/WrapperAdaptive";
import NFTMobile from "@/components/ui/nft/ui/NFTMobile/NFTMobile";
import NFTDesktop from "@/components/ui/nft/ui/NFTDesktop/NFTDesktop";

export default function BaseNFT () {

    return (
        <WrapperAdaptive size = {1250} mobileVersion = {<NFTMobile/>} desktopVersion = {<NFTDesktop/>}/>
    )
}