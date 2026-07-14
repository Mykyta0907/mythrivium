import WrapperAdaptive from "@/components/shared/wrapper-adaptive/WrapperAdaptive";
import MobileNFT from "@/components/ui/nft/layout/MobileNFT";
import TableNFT from "@/components/ui/nft/layout/TableNFT";
import { NFTData } from "@/types/global";


export default function BaseNFT ({nftData}: { nftData: NFTData[] }) {
    return <WrapperAdaptive size = {1250} mobileVersion = {<MobileNFT arrayNft = {nftData}/>}
        desktopVersion = {<TableNFT arrayNft = {nftData}/>}/>;
}