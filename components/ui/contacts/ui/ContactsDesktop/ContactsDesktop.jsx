import Header from "@/components/layout/Header/Header";
import WrapperTable from "@/components/ui/contacts/common/WrapperTable/WrapperTable";
import TableBody from "@/components/ui/contacts/ui/TableBody/TableBody";
import BaseFooter from "@/components/layout/Footer/BaseFooter/BaseFooter";


export default function ContactsDesktop(){
    return (
        <>
            <Header type = 'default'/>
            <WrapperTable>
                <TableBody/>
            </WrapperTable>
            <BaseFooter/>
        </>
    )
}