import ServicesLists from "@/components/ui/services/widgets/ServicesLists/ServicesLists";
import Header from "@/components/layout/Header/Header";
import MobileBody from "@/components/ui/services/common/MobileBody/MobileBody";

export default function ServicesMobile () {
    return (
        <>
            <Header type = 'mobile' className = 'services-btn-next animated-component'/>
            <section className = 'services'>
                <MobileBody firstList = {<ServicesLists nameList = 'first'/>}
                    secondList = {<ServicesLists nameList = 'second'/>}/>
            </section>
        </>
    )
}