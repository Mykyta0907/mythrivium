import SkeletonServices from "@/components/shared/skeleton/SkeletonServices/SkeletonServices";
import "./Skeleton.scss";
import SkeletonNft from "@/components/shared/skeleton/SkeletonNFT/SkeletonNFT";
import type { ReactElement } from "react";
import type { SkeletonProps } from "@/types/global";


export default function Skeleton({ type }: SkeletonProps): ReactElement | null {
  switch (type) {
    case "services":
      return <SkeletonServices/>;
    case "nft":
      return <SkeletonNft/>;
    default:
      return null;
  }
}