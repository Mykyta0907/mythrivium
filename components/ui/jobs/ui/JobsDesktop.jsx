import Header from "@/components/ui/header/Header";
import TableVer from "@/components/ui/jobs/layout/TableVer";
import TableItem from "@/components/ui/jobs/ui/TableItems";
import PropTypes from "prop-types";

export default function JobsDesktop ({firstGroup, secondGroup, thirdGroup}) {

    return (
        <>
            <Header type = 'default' className = 'services-btn-next animated-component'/>
            <TableVer firstSectionItems = {<TableItem group = {firstGroup}/>}
                secondSectionItems = {<TableItem group = {secondGroup}/>}
                thirdSectionItems = {<TableItem group = {thirdGroup}/>}/>
        </>
    )
}


JobsDesktop.propTypes = {
    firstGroup: PropTypes.array.isRequired,
    secondGroup: PropTypes.array.isRequired,
    thirdGroup: PropTypes.array.isRequired,
}