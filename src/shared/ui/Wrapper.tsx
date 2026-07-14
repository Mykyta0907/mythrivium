"use client";

import type { WrapperProps } from "@/shared/types/shared";
import { memo } from "react";
import "./Wrapper.scss";


function Wrapper({ className, children }: WrapperProps) {
  return (
      <section className={ className }>
        { children }
      </section>
  );
}


export default memo( Wrapper );


