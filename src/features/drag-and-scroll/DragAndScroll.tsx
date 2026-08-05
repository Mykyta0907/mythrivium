"use client";

import { memo, useCallback, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { ForwardContainer } from "@/shared/ui/ForwardContainer";
import type { DragAndScrollPick } from "@/shared/types/shared";
import "./DragAndScroll.scss";


function DragAndScroll({ children, type }: DragAndScrollPick) {
  const sliderRef = useRef<HTMLDivElement | null>( null );
  const [isDragging, setIsDragging] = useState( false );
  const [dragStart, setDragStart] = useState( 0 );
  const [scrollStart, setScrollStart] = useState( 0 );
  const isVertical = type === "rotated";

  const handleMouseDown = useCallback(
      (e: MouseEvent<HTMLDivElement>) => {
        if (!sliderRef.current) return;

        setIsDragging( true );
        setDragStart( isVertical ? e.pageY : e.pageX );
        setScrollStart( isVertical ? sliderRef.current.scrollTop : sliderRef.current.scrollLeft );
      },
      [isVertical],
  );

  const handleMouseMove = useCallback(
      (e: MouseEvent<HTMLDivElement>) => {
        if (!isDragging || !sliderRef.current) return;

        e.preventDefault();

        const point = isVertical ? e.pageY : e.pageX;
        const walk = (point - dragStart) * 1.5;

        if (isVertical) {
          sliderRef.current.scrollTop = scrollStart - walk;
        }
        else {
          sliderRef.current.scrollLeft = scrollStart - walk;
        }
      },
      [
        isDragging,
        dragStart,
        scrollStart,
        isVertical,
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