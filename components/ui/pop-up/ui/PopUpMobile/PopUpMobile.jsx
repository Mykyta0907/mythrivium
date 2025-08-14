import DragAndScroll from "@/components/shared/DragAndScroll/DragAndScroll";
import MobileLists from "@/components/ui/pop-up/widgets/MobileLists/MobileLists";
import DescriptionMobile from "@/components/ui/pop-up/ui/DescriptionMobile/DescriptionMobile";
import WrapperMobile from "@/components/ui/pop-up/common/WrapperMobile/WrapperMobile";
import PropTypes from 'prop-types';

export default function PopUpMobile ({
    name,
    body,
    imagesArray,
    itemId
}) {

    return (
        <WrapperMobile name = {name}>
            <DragAndScroll type = "pop-up">
                <MobileLists itemId = {itemId} imagesArray = {imagesArray}/>
            </DragAndScroll>
            <DescriptionMobile body = {body}/>
        </WrapperMobile>
    )
}


PopUpMobile.propTypes = {
    name: PropTypes.string.isRequired,
    imagesArray: PropTypes.array.isRequired,
    body: PropTypes.string.isRequired,
    itemId: PropTypes.string.isRequired
}