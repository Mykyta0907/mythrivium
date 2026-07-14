"use client";

import type { WrapperAdaptiveProps } from "@/shared/types/shared";
import { memo } from "react";
import useWindowWidth from "@/shared/hooks/useWindowWidth";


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

