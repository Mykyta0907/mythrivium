"use client";

import PropTypes from 'prop-types';
import {memo} from "react";
import './List.scss';

function List ({children, className, ...rest}) {
    return (
        <ul className = {className} {...rest}>
            {children}
        </ul>
    )
}

List.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string.isRequired,
}

export default memo(List);
