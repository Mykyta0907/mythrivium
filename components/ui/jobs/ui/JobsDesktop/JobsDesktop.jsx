import Header from "@/components/layout/Header/Header";
import WrapperTable from "@/components/ui/jobs/common/WrapperTable/WrapperTable";
import TableItem from "@/components/ui/jobs/widgets/TableItem/TableItem";
import PropTypes from "prop-types";

export default function JobsDesktop ({firstGroup, secondGroup, thirdGroup}) {

    return (
        <>
            <Header type = 'default' className = 'services-btn-next animated-component'/>
            <WrapperTable firstSectionItems = {<TableItem group = {firstGroup}/>}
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