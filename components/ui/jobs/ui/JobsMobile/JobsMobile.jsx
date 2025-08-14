import Header from "@/components/layout/Header/Header";
import WrapperMobile from "@/components/ui/jobs/common/WrapperMobile/WrapperMobile";
import DragAndScroll from "@/components/shared/DragAndScroll/DragAndScroll";
import MobileItem from "@/components/ui/jobs/widgets/MobileItem/MobileItem";
import PropTypes from "prop-types";

export default function JobsMobile ({items}) {
    return (
        <>
            <Header type = 'mobile' className = 'services-btn-next animated-component'/>
            <WrapperMobile>
                <DragAndScroll type = 'jobs'>
                    <MobileItem group = {items}/>
                </DragAndScroll>
            </WrapperMobile>
        </>
    )
}

JobsMobile.propTypes = {
    items: PropTypes.array.isRequired
}