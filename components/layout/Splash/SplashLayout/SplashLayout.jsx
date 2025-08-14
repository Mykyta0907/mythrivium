'use client';


import PropTypes from 'prop-types';
import {memo, useCallback, useEffect, useState} from 'react';
import SplashScreen from '../SplashScreen/SplashScreen';

function SplashLayout ({children, delay = 3000}) {
    const [showSplash, setShowSplash] = useState(false);
    const [hydrated, setHydrated] = useState(false);

    const handleHasVisited = useCallback(() => {
        setHydrated(true);
        const hasVisited = sessionStorage.getItem('hasVisited');

        if (!hasVisited) {
            setShowSplash(true);
            sessionStorage.setItem('hasVisited', 'true')

            const timeout = setTimeout(() => {
                setShowSplash(false);
            }, delay);

            return () => clearTimeout(timeout);
        }

    }, [delay]);

    useEffect(() => {
        return handleHasVisited();
    }, [handleHasVisited]);

    if (!hydrated) return null;

    return <>{showSplash ? <SplashScreen/> : children}</>;
}

SplashLayout.propTypes = {
    children: PropTypes.node.isRequired,
    delay: PropTypes.number,
}

export default memo(SplashLayout);