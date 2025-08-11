import DragAndScrollPop from "@/components/shared/DragAndScrollPop/DragAndScrollPop";
import MobileLists from "@/components/ui/pop-up/widgets/MobileLists/MobileLists";
import DescriptionMobile from "@/components/ui/pop-up/ui/DescriptionMobile/DescriptionMobile";
import WrapperMobile from "@/components/ui/pop-up/common/WrapperMobile/WrapperMobile";
import PropTypes from 'prop-types';

export default function PopUpMobile ({
    ref,
    name,
    onMouseDown,
    onMouseLeave,
    onMouseUp,
    onMouseMove,
    body,
    imagesArray,
    itemId
}) {

    return (
        <WrapperMobile name = {name}>
            <DragAndScrollPop ref = {ref} onMouseDown = {onMouseDown} onMouseLeave = {onMouseLeave}
                onMouseUp = {onMouseUp} onMouseMove = {onMouseMove}>
                <MobileLists itemId = {itemId} imagesArray = {imagesArray}/>
            </DragAndScrollPop>
            <DescriptionMobile body = {body}/>
        </WrapperMobile>
    )
}


PopUpMobile.propTypes = {
    name: PropTypes.string.isRequired,
    onMouseDown: PropTypes.func.isRequired,
    onMouseLeave: PropTypes.func.isRequired,
    onMouseUp: PropTypes.func.isRequired,
    onMouseMove: PropTypes.func.isRequired,
    ref: PropTypes.any.isRequired,
    imagesArray: PropTypes.array.isRequired,
    body: PropTypes.string.isRequired,
    itemId: PropTypes.string.isRequired
}