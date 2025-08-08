"use client";


import PropTypes from 'prop-types';
import {useEffect, useRef, useState} from 'react';
import PopUpMobile from "@/components/ui/pop-up/ui/PopUpMobile/PopUpMobile";
import PopUpDesktop from "@/components/ui/pop-up/ui/PopUpDesktop/PopUpDesktop";
import WrapperAdaptive from "@/components/shared/WrapperAdaptive/WrapperAdaptive";

export default function BasePopUp ({slug}) {
    const [item, setItem] = useState({});
    const [descriptionItem, setDescriptionItem] = useState({});
    const images = item.images || [];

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
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseLeave = () => setIsDragging(false);

    async function fetchData () {
        try{
            const [galleryRes, jobsRes] = await Promise.all([
                fetch("http://localhost:3000/api/gallery"),
                fetch("http://localhost:3000/api/jobs")
            ]);

            const [galleryData, jobsData] = await Promise.all([
                galleryRes.json(),
                jobsRes.json()
            ]);

            const foundItem = galleryData.find(item => String(item.name) === String(slug)) || null;
            const foundDescription = jobsData.find(item => String(item.name) === String(slug)) || null;

            setItem(foundItem);
            setDescriptionItem(foundDescription);

        } catch (error){
            console.error('Fetch error:', error);
        }
    }

    useEffect(() => {
        fetchData();
    }, [slug]);

    if (!item) return <div>Item with id "{slug}" not found</div>;

    return (
        <WrapperAdaptive
            size={1150}
            mobileVersion={
                <PopUpMobile
                    imagesArray={images}
                    onMouseDown={handleMouseDown}
                    onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                    ref={sliderRef}
                    name={item.name}
                    body={descriptionItem.description}
                />
            }
            desktopVersion={
                <PopUpDesktop
                    name={item.name}
                    body={descriptionItem.description}
                    imagesArray={images}
                />
            }
        />
    )
}

BasePopUp.propTypes = {
    slug: PropTypes.string,
}

