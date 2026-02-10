import SkeletonServices from "@/components/shared/skeleton/SkeletonServices/SkeletonServices";
import "./Skeleton.scss";
import SkeletonNft from "@/components/shared/skeleton/SkeletonNFT/SkeletonNFT";


export default function Skeleton({ type }) {
  switch (type) {
    case "services":
      return (
          <SkeletonServices/>
      );
    case "nft":
      return (
          <SkeletonNft/>
      );
    default:
      return null;
  }

}
