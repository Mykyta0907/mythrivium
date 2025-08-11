import WrapperTable from "@/components/ui/about/common/WrapperTable/WrapperTable";
import TableList from "@/components/ui/about/widgets/TableList/TableList";
import BannerTable from "@/components/ui/about/ui/BannerTable/BannerTable";
import Header from "@/components/layout/Header/Header";


export default function AboutDesktop () {
    return (
        <>
            <WrapperTable>
                <TableList/>
                <BannerTable/>
            </WrapperTable>
            <Header type = 'rotable' className = 'services-btn-next animated-component'/>
        </>
    )
}