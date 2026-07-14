import Header from "@/widgets/header/Header";
import TableBody from "@/widgets/contact-form/TableBody";
import BaseFooter from "@/widgets/footer/Footer";
import Wrapper from "@/shared/ui/Wrapper";


export default function ContactsDesktop () {
    return (
        <>
            <Header type = 'default'/>
            <Wrapper className = 'contacts'>
                <TableBody/>
            </Wrapper>
            <BaseFooter/>
        </>
    );
}