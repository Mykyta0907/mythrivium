import TableLists from "@/components/ui/pop-up/widgets/TableLists/TableLists";
import DescriptionTable from "@/components/ui/pop-up/ui/DescriptionTable/DescriptionTable";
import WrapperTable from "@/components/ui/pop-up/common/WrapperTable/WrapperTable";
import PropTypes from "prop-types";

export default function PopUpDesktop ({name, body, imagesArray, itemId}) {


    return (
        <WrapperTable>
            <TableLists itemId = {itemId} imagesArray = {imagesArray}/>
            <DescriptionTable name = {name} body = {body}/>
        </WrapperTable>
    )
}


PopUpDesktop.propTypes = {
    imagesArray: PropTypes.array.isRequired,
    name: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    itemId: PropTypes.string.isRequired,
}