"use client";

import type { WrapperAdaptiveProps } from "@/types/shared";
import { memo } from "react";
import useWindowWidth from "@/hooks/useWindowWidth";


function WrapperAdaptive({ size, mobileVersion, desktopVersion }: WrapperAdaptiveProps) {
  const width = useWindowWidth();

  return (
      <>
        { width < size
            ?
            mobileVersion
            :
            desktopVersion
        }
      </>
  );
}

export default memo( WrapperAdaptive );

