"use client";
import React, { memo } from "react";


function Button({ onClick, className, children, ...rest }) {
  return (
      <button className = {className} onClick = {onClick} {...rest}> {children}</button>
  );
}

export default memo(Button);
