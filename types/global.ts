import type { ReactNode } from "react";


interface HomeData {
  _id: string;
  image: string;
}

interface NFTData {
  _id: string;
  name: string;
  image: string;
  images: string[];
  collectionDescription: string;
}

interface JobData {
  _id: string;
  id: string;
  name: string;
  description: string;
  image: string;
  reference: string;
  styleKey: string;
}

interface ServiceData {
  _id: string;
  type: "image" | "text";
  className?: string;
  imageClass?: string;
  src?: string;
  title?: string;
  content?: string[];
}

type SplashProps = {
  children: ReactNode;
  delay?: number;
}

type SkeletonProps = {
  type: string;
};


export type {
  SplashProps, SkeletonProps,
  HomeData,
  NFTData,
  JobData,
  ServiceData,
};