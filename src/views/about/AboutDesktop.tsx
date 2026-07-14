import Wrapper from "@/shared/ui/Wrapper";
import TableList from "@/views/about/TableList";
import BannerTable from "@/widgets/banner-table/BannerTable";
import Header from "@/widgets/header/Header";


export default function AboutDesktop () {
    return (
        <>
            <Wrapper className = 'table-about'>
                <TableList/>
                <BannerTable/>
            </Wrapper>
            <Header type = 'rotable' className = 'services-btn-next animated-component'/>
        </>
    );
}