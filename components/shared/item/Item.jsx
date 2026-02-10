"use client";


import React, { memo } from "react";
import PropTypes from "prop-types";


function Item({ children, className, onClick, ...rest }) {
  return (
      <li className = {className} onClick = {onClick} {...rest}>{children}</li>
  );
}

Item.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  onClick: PropTypes.func,
};

export default memo(Item);

