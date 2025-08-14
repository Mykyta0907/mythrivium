"use client";


import PropTypes from 'prop-types';
import {useCallback, useEffect, useState} from 'react';
import PopUpMobile from "@/components/ui/pop-up/ui/PopUpMobile/PopUpMobile";
import PopUpDesktop from "@/components/ui/pop-up/ui/PopUpDesktop/PopUpDesktop";
import WrapperAdaptive from "@/components/layout/WrapperAdaptive/WrapperAdaptive";


export default function BasePopUp ({slug, galleryData}) {
    const [items, setItems] = useState(galleryData);
    const [item, setItem] = useState({});
    const [descriptionItem, setDescriptionItem] = useState({});
    const images = item.images || [];

    const foundItems = useCallback(() => {
        if (!items) return console.error('ArrayItems not found');
        if (items.length === 0) return console.error('No items found.');

        const foundItem = items.find(item => String(item.name) === String(slug)) || null;
        const foundDescription = items.find(item => String(item.name) === String(slug)) || null;

        setItem(foundItem);
        setDescriptionItem(foundDescription);
    }, [items, slug]);

    useEffect(() => {
        foundItems();
    }, [slug]);

    if (!item) return <div>Item with id "{slug}" not found</div>;

    return (
        <WrapperAdaptive size = {1150} mobileVersion = {
            <PopUpMobile itemId = {item._id} imagesArray = {images} name = {item.name}
                body = {descriptionItem.collectionDescription}/>
        } desktopVersion = {
            <PopUpDesktop itemId = {item._id} name = {item.name} body = {descriptionItem.collectionDescription}
                imagesArray = {images}/>
        }/>
    )
}

BasePopUp.propTypes = {
    slug: PropTypes.string.isRequired,
    galleryData: PropTypes.array.isRequired,
}

