import ContactsDesktop from "@/components/ui/contacts/ui/ContactsDesktop/ContactsDesktop";
import ContactsMobile from "@/components/ui/contacts/ui/ContactsMobile/ContactsMobile";
import WrapperAdaptive from "@/components/shared/wrapper-adaptive/WrapperAdaptive";

export default function ContactsBase () {
    return <WrapperAdaptive size = {1150} mobileVersion = {<ContactsMobile/>} desktopVersion = {<ContactsDesktop/>}/>
}