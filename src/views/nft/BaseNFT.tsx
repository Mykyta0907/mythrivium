import WrapperAdaptive from "@/shared/ui/WrapperAdaptive";
import MobileNFT from "@/views/nft/MobileNFT";
import TableNFT from "@/views/nft/TableNFT";
import { NFTData } from "@/shared/types/global";


export default function BaseNFT ({nftData}: { nftData: NFTData[] }) {
    return <WrapperAdaptive size = {1250} mobileVersion = {<MobileNFT arrayNft = {nftData}/>}
        desktopVersion = {<TableNFT arrayNft = {nftData}/>}/>;
}