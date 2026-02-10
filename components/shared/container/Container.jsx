"use client";
import React, { memo } from "react";


function Container({ className, children, ...rest }) {
  return (
      <div className = {className} {...rest}>
        {children}
      </div>
  );
}

export default memo(Container);
