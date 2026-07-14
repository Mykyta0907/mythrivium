import SkeletonServices from "@/shared/ui/SkeletonServices";
import "./Skeleton.scss";
import SkeletonNft from "@/shared/ui/SkeletonNFT";
import type { ReactElement } from "react";
import type { SkeletonProps } from "@/shared/types/global";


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