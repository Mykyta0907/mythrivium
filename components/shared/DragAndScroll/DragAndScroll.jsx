import {memo, useCallback, useRef, useState} from "react";
import PropTypes from "prop-types";
import './DragAndScroll.scss';

function DragAndScroll ({children, type}) {
    const sliderRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const handleMouseDown = useCallback((e) => {
        if (!sliderRef.current) return;
        setIsDragging(true);
        setStartX(e.pageX - sliderRef.current.offsetLeft);
        setScrollLeft(sliderRef.current.scrollLeft);
    }, []);
    const handleMouseMove = useCallback((e) => {
        if (!isDragging || !sliderRef.current) return;
        e.preventDefault();
        const x = e.pageX - sliderRef.current.offsetLeft;
        const walk = (x - startX) * 1.5;
        sliderRef.current.scrollLeft = scrollLeft - walk;
    }, [isDragging, startX, scrollLeft]);
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseLeave = () => setIsDragging(false);

    switch (type.toLowerCase()) {

    case "jobs":
        return (
            <div className = 'scroll-container' ref = {sliderRef} onMouseDown = {handleMouseDown}
                onMouseMove = {handleMouseMove} onMouseUp = {handleMouseUp} onMouseLeave = {handleMouseLeave}>
                {children}
            </div>
        )

    case "pop-up":
        return (
            <div ref = {sliderRef} onMouseDown = {handleMouseDown} onMouseMove = {handleMouseMove}
                onMouseUp = {handleMouseUp} onMouseLeave = {handleMouseLeave} className = 'pop-drag-container'>
                {children}
            </div>
        )

    default:
        return null;
    }
}

DragAndScroll.propTypes = {
    children: PropTypes.node,
    type: PropTypes.string.isRequired,
}

export default memo(DragAndScroll);