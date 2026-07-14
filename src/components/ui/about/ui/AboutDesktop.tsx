import Wrapper from "@/components/shared/wrapper/Wrapper";
import TableList from "@/components/ui/about/widgets/TableList";
import BannerTable from "@/components/ui/about/ui/BannerTable/BannerTable";
import Header from "@/components/ui/header/Header";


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