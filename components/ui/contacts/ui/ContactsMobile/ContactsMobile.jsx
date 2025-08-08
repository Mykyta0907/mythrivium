import Header from "@/components/layout/Header/Header";
import WrapperMobile from "@/components/ui/contacts/common/WrapperMobile/WrapperMobile";
import TableForm from "@/components/ui/contacts/ui/TableForm/TableForm";
import BaseFooter from "@/components/layout/Footer/BaseFooter/BaseFooter";


export default function ContactsMobile(){
    return (
        <>
            <Header type = 'mobile'/>
            <WrapperMobile>
                <TableForm/>
            </WrapperMobile>
            <BaseFooter/>
        </>
    )
}