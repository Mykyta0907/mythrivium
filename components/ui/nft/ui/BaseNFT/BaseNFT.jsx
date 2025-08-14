import WrapperAdaptive from "@/components/layout/WrapperAdaptive/WrapperAdaptive";
import MobileNFT from "@/components/ui/nft/ui/MobileNFT/MobileNFT";
import TableNFT from "@/components/ui/nft/ui/TableNFT/TableNFT";

async function nftData () {
    const response = await fetch("http://localhost:3000/api/nft", {
        cache: "force-cache",
        next: {revalidate: 4500},
    });
    return await response.json();
}

export default async function BaseNFT () {
    const nft = await nftData();
    console.log(nft)

    return <WrapperAdaptive size = {1250} mobileVersion = {<MobileNFT arrayNft = {nft}/>}
        desktopVersion = {<TableNFT arrayNft = {nft}/>}/>
}