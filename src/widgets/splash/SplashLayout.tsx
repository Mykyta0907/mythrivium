"use client";


import { memo, useCallback, useEffect, useState } from "react";
import type { ReactElement } from "react";
import { SplashProps } from "@/shared/types/global";
import SplashScreen from "./SplashScreen";


function SplashLayout({ children, delay = 3000 }: SplashProps): ReactElement | null {
  const [showSplash, setShowSplash] = useState( false );
  const [hydrated, setHydrated] = useState( false );

  const handleHasVisited = useCallback( () => {
    setHydrated( true );
    const hasVisited = sessionStorage.getItem( "hasVisited" );

    if (!hasVisited) {
      setShowSplash( true );
      sessionStorage.setItem( "hasVisited", "true" );

      const timeout = setTimeout( () => {
        setShowSplash( false );
      }, delay );

      return () => clearTimeout( timeout );
    }

  }, [delay] );

  useEffect( () => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    return handleHasVisited();
  }, [handleHasVisited] );

  if (!hydrated) return null;

  return <>{ showSplash ? <SplashScreen/> : children }</>;
}


export default memo( SplashLayout );