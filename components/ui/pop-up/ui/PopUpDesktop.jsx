import PopList from "@/components/ui/pop-up/widgets/PopList";
import Description from '@/components/ui/pop-up/layout/DescriptionPop'
import PropTypes from "prop-types";
import Wrapper from '@/components/shared/wrapper/Wrapper'
import {slideDownStop} from "@/styles/animationVariables";

export default function PopUpDesktop ({name, body, imagesArray, itemId}) {
    return (
        <Wrapper className = 'table-popUp'>
            <PopList classList = 'pop-list' variant = {slideDownStop} classPopItem = 'pop-item' itemId = {itemId}
                imagesArray = {imagesArray}/>
            <Description version = 'desktop' classDescription = 'description' classBody = 'description-body'
                classFooter = 'description-footer' classBox = 'box-footer' classBtn = 'btn-style' name = {name}
                body = {body}/>
        </Wrapper>
    )
}


PopUpDesktop.propTypes = {
    imagesArray: PropTypes.array.isRequired,
    name: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    itemId: PropTypes.string.isRequired,
}