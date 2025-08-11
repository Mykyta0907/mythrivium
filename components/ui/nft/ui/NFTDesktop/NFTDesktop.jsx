
import WrapperNFT from "@/components/ui/nft/common/WrapperNFT/WrapperNFT";
import TableCube from "@/components/ui/nft/ui/TableCube/TableCube";
import Header from "@/components/layout/Header/Header";

export default function NFTMDesktop(){
    return (
        <WrapperNFT type = 'table'>
            <TableCube/>
            <Header type = 'services' classNameSvg = 'svg-next-nft'
                className = 'NFT-btn-next animated-component'/>
        </WrapperNFT>
    )
}