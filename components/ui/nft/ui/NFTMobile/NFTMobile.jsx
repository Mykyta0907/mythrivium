import Header from "@/components/layout/Header/Header";
import WrapperNFT from "@/components/ui/nft/common/WrapperNFT/WrapperNFT";
import MobileCube from "@/components/ui/nft/ui/MobileCube/MobileCube";


export default function NFTMobile(){
    return (
        <>
            <Header type = 'mobile' classNameSvg = 'svg-next-nft'
                className = 'NFT-btn-next animated-component'/>
            <WrapperNFT type = 'mobile'>
                <MobileCube/>
            </WrapperNFT>
        </>
    )
}