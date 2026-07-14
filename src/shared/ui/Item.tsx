"use client";


import { memo } from "react";
import type { ItemProps } from "@/shared/types/shared";


function Item({ children, className, onClick, ...rest }: ItemProps) {
  return (
      <li className={ className } onClick={ onClick } { ...rest }>{ children }</li>
  );
}


export default memo( Item );

