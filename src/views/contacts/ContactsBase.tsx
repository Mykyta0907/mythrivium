import ContactsDesktop from "@/views/contacts/ContactsDesktop";
import ContactsMobile from "@/views/contacts/ContactsMobile";
import WrapperAdaptive from "@/shared/ui/WrapperAdaptive";

export default function ContactsBase () {
    return <WrapperAdaptive size = {1150} mobileVersion = {<ContactsMobile/>} desktopVersion = {<ContactsDesktop/>}/>;
}