"use client";

import { ListProps } from "@/types/shared";
import { memo } from "react";
import "./List.scss";


function List({ children, className, ...rest }: ListProps) {
  return (
      <ul className={ className } { ...rest }>
        { children }
      </ul>
  );
}

export default memo(List);
