"use client";


import {memo, useCallback, useEffect, useRef, useState} from "react";
import WrapperAdaptive from "@/components/shared/WrapperAdaptive/WrapperAdaptive";
import JobsDesktop from "@/components/ui/jobs/ui/JobsDesktop/JobsDesktop";
import JobsMobile from "@/components/ui/jobs/ui/JobsMobile/JobsMobile";

function JobsBase () {
    const [items, setItems] = useState([]);
    const firstGroup = items.slice(0, 2);
    const secondGroup = items.slice(2, 4);
    const thirdGroup = items.slice(4, 6);
    const sliderRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const handleMouseDown = (e) => {
        if (!sliderRef.current) return;
        setIsDragging(true);
        setStartX(e.pageX - sliderRef.current.offsetLeft);
        setScrollLeft(sliderRef.current.scrollLeft);
    };
    const handleMouseMove = (e) => {
        if (!isDragging || !sliderRef.current) return;
        e.preventDefault();
        const x = e.pageX - sliderRef.current.offsetLeft;
        const walk = (x - startX) * 1.5;
        sliderRef.current.scrollLeft = scrollLeft - walk;
    };
    const handleMouseUp = useCallback(() => setIsDragging(false), []);
    const handleMouseLeave = useCallback(() => setIsDragging(false), []);

    async function fetchData () {
        try{
            const res = await fetch('http://localhost:3000/api/jobs');
            const data = await res.json();

            if (data.length > 0) {
                setItems(data);
            } else {
                console.error('Array is empty');
            }
        } catch (error){
            console.log(error);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <WrapperAdaptive size = {1150} mobileVersion = {
            <JobsMobile ref={sliderRef} onMouseDown = {handleMouseDown} onMouseLeave = {handleMouseLeave}
                onMouseUp = {handleMouseUp} onMouseMove = {handleMouseMove} items = {items}/>} desktopVersion = {
            <JobsDesktop firstGroup = {firstGroup} secondGroup = {secondGroup} thirdGroup = {thirdGroup}/>
        }/>
    )

}


export default memo(JobsBase);