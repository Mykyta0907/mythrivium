import Header from "@/components/layout/Header/Header";
import ServicesLists from "@/components/ui/services/widgets/ServicesLists/ServicesLists";
import TableBody from "@/components/ui/services/common/TableBody/TableBody";
import './ServicesDesktop.scss';


export default function ServicesDesktop () {
    return (
        <section className = 'services'>
            <TableBody firstList = {<ServicesLists nameList = 'first'/>}
                secondList = {<ServicesLists nameList = 'second'/>}/>
            <Header type = 'rotable' className = 'services-btn-next animated-component'/>
        </section>
    )
}