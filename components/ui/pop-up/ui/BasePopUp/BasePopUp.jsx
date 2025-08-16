"use client";


import PropTypes from 'prop-types';
import {useState} from 'react';
import PopUpMobile from "@/components/ui/pop-up/ui/PopUpMobile/PopUpMobile";
import PopUpDesktop from "@/components/ui/pop-up/ui/PopUpDesktop/PopUpDesktop";
import WrapperAdaptive from "@/components/layout/WrapperAdaptive/WrapperAdaptive";


export default function BasePopUp ({foundItem}) {
    const [item, setItem] = useState(foundItem);
    const [descriptionItem, setDescriptionItem] = useState(foundItem);
    const images = item.images || [];

    if (!item) return <div>Item with id "{foundItem}" not found</div>;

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
    foundItem: PropTypes.object.isRequired,
}

