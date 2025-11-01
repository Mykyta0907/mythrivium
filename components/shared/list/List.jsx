"use client";

import PropTypes from 'prop-types';
import {memo} from "react";
import './List.scss';

function List ({children, className}) {
    return (
        <ul className = {className}>
            {children}
        </ul>
    )
}

export default memo(List);

List.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string.isRequired,
}