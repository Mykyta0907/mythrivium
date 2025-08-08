import Header from "@/components/layout/Header/Header";
import WrapperMobile from "@/components/ui/jobs/common/WrapperMobile/WrapperMobile";
import DragAndScrollJobs from "@/components/layout/DragAndScrollJobs/DragAndScrollJobs";
import MobileItem from "@/components/ui/jobs/widgets/MobileItem/MobileItem";
import PropTypes from "prop-types";

export default function JobsMobile ({
    ref,
    onMouseDown,
    onMouseLeave,
    onMouseUp,
    onMouseMove,
    items
}) {
    return (
        <>
            <Header type = 'mobile' className = 'services-btn-next animated-component'/>
            <WrapperMobile>
                <DragAndScrollJobs ref = {ref} onMouseDown = {onMouseDown} onMouseLeave = {onMouseLeave}
                    onMouseUp = {onMouseUp} onMouseMove = {onMouseMove}>
                    <MobileItem group = {items}/>
                </DragAndScrollJobs>
            </WrapperMobile>
        </>
    )
}

JobsMobile.propTypes = {
    ref: PropTypes.any,
    onMouseDown: PropTypes.func.isRequired,
    onMouseLeave: PropTypes.func.isRequired,
    onMouseUp: PropTypes.func.isRequired,
    onMouseMove: PropTypes.func.isRequired,
    items: PropTypes.array.isRequired
}