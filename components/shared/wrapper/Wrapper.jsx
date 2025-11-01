"use client";

import PropTypes from 'prop-types';
import {memo} from "react";
import './Wrapper.scss';

function Wrapper ({className, children}) {
    return (
        <section className = {className}>
            {children}
        </section>
    )
}


export default memo(Wrapper);

Wrapper.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string.isRequired,
}

