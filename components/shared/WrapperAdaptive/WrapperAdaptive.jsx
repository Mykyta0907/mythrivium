"use client";


import PropTypes from 'prop-types';
import {memo} from "react";
import useWindowWidth from "@/hooks/useWindowWidth";

function WrapperAdaptive ({ size, mobileVersion, desktopVersion}) {
    const width = useWindowWidth();

    return (
        <>
            {width < size
                ?
                    mobileVersion
                :
                    desktopVersion
            }
        </>
    )
}

WrapperAdaptive.propTypes = {
    size: PropTypes.number.isRequired,
    mobileVersion: PropTypes.node.isRequired,
    desktopVersion: PropTypes.node.isRequired,
}

export default memo(WrapperAdaptive);

