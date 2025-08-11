import PropTypes from 'prop-types';
import {slideDownStop} from "@/lib/animationVariables";
import {motion} from 'framer-motion';
import Image from "next/image";
import './TableLists.scss';


function TableLists ({imagesArray, itemId}) {

    return (
        <ul className = 'pop-list' key = {itemId}>
            {imagesArray.map((image, index) => (
                <motion.li key = {index} custom = {index} className = 'pop-item' initial = "hidden" animate = "visible"
                    variants = {slideDownStop}>
                    <Image className = 'pop-item' width = {200} height = {200} src = {image} alt = 'photo'/>
                </motion.li>
            ))}
        </ul>
    )
}


TableLists.propTypes = {
    imagesArray: PropTypes.array.isRequired,
    itemId: PropTypes.string.isRequired
}

export default TableLists;