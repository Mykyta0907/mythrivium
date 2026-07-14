"use client";
import { memo } from "react";
import { ButtonProps } from "@/shared/types/shared";


function Button({ onClick, className, children, disabled, ...rest }: ButtonProps) {
  return (
      <button className={ className } onClick={ onClick } disabled={ disabled } { ...rest }> { children }</button>
  );
}

export default memo( Button );
