import Header from "@/components/ui/header/Header";
import TableBody from "@/components/ui/contacts/features/TableBody/TableBody";
import BaseFooter from "@/components/ui/footer/BaseFooter";
import Wrapper from '@/components/shared/wrapper/Wrapper';


export default function ContactsDesktop () {
    return (
        <>
            <Header type = 'default'/>
            <Wrapper className = 'contacts'>
                <TableBody/>
            </Wrapper>
            <BaseFooter/>
        </>
    )
}