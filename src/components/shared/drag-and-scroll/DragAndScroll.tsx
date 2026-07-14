"use client";

import { memo, useCallback, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { ForwardContainer } from "@/components/shared/container/ForwardContainer";
import type { DragAndScrollPick } from "@/types/shared";
import "./DragAndScroll.scss";


function DragAndScroll({ children, type }: DragAndScrollPick) {
  const sliderRef = useRef<HTMLDivElement | null>( null );
  const [isDragging, setIsDragging] = useState( false );
  const [startX, setStartX] = useState( 0 );
  const [scrollLeft, setScrollLeft] = useState( 0 );

  const handleMouseDown = useCallback(
      (e: MouseEvent<HTMLDivElement>) => {
        if (!sliderRef.current) return;

        setIsDragging( true );
        setStartX( e.pageX - sliderRef.current.offsetLeft );
        setScrollLeft( sliderRef.current.scrollLeft );
      },
      [],
  );

  const handleMouseMove = useCallback(
      (e: MouseEvent<HTMLDivElement>) => {
        if (!isDragging || !sliderRef.current) return;

        e.preventDefault();

        const x = e.pageX - sliderRef.current.offsetLeft;
        const walk = (x - startX) * 1.5;

        sliderRef.current.scrollLeft = scrollLeft - walk;
      },
      [
        isDragging,
        startX,
        scrollLeft,
      ],
  );
  const handleMouseUp = () => setIsDragging( false );
  const handleMouseLeave = () => setIsDragging( false );

  switch (type) {

    case "jobs":
      return (
          <ForwardContainer className="scroll-container" ref={ sliderRef } onMouseDown={ handleMouseDown }
                            onMouseMove={ handleMouseMove } onMouseUp={ handleMouseUp }
                            onMouseLeave={ handleMouseLeave }>
            { children }
          </ForwardContainer>
      );

    case "rotated":
      return (
          <ForwardContainer className="rotated-drag-container" ref={ sliderRef } onMouseDown={ handleMouseDown }
                            onMouseMove={ handleMouseMove } onMouseUp={ handleMouseUp }
                            onMouseLeave={ handleMouseLeave }>
            { children }
          </ForwardContainer>
      );

    case "pop-up":
      return (
          <ForwardContainer ref={ sliderRef } onMouseDown={ handleMouseDown } onMouseMove={ handleMouseMove }
                            onMouseUp={ handleMouseUp } onMouseLeave={ handleMouseLeave }
                            className="pop-drag-container">
            { children }
          </ForwardContainer>
      );

    default:
      return null;
  }
}

export default memo( DragAndScroll );