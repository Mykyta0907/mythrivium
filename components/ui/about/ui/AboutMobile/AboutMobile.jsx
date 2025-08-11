import Header from "@/components/layout/Header/Header";
import WrapperMobile from "@/components/ui/about/common/WrapperMobile/WrapperMobile";
import Accordion from "@/components/shared/Accordion/AccordionBase/AccordionBase";
import BaseFooter from "@/components/layout/Footer/BaseFooter/BaseFooter";


export default function AboutMobile() {
    return (
        <>
            <Header type = 'mobile' className = 'services-btn-next animated-component'/>
            <WrapperMobile>
                <Accordion/>
            </WrapperMobile>
            <BaseFooter/>
        </>
    )
}