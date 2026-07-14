"use client";
import { memo } from "react";
import { ContainerPick } from "@/shared/types/shared";


function Container({ className, children, ...rest }: ContainerPick) {
  return (
      <div className={ className } { ...rest }>
        { children }
      </div>
  );
}


export default memo( Container );
