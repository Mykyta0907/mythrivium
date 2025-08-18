import WrapperAdaptive from "@/components/layout/WrapperAdaptive/WrapperAdaptive";
import MobileNFT from "@/components/ui/nft/ui/MobileNFT/MobileNFT";
import TableNFT from "@/components/ui/nft/ui/TableNFT/TableNFT";


export default function BaseNFT ({nftData}) {
    return <WrapperAdaptive size = {1250} mobileVersion = {<MobileNFT arrayNft = {nftData}/>}
        desktopVersion = {<TableNFT arrayNft = {nftData}/>}/>
}