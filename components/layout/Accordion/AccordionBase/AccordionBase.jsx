import WrapperAccordion from "@/components/layout/Accordion/WrapperAccordion/WrapperAccordion";
import AccordionItem from "@/components/layout/Accordion/AccordionItem/AccordionItem";

export default function AccordionBase () {

    const aboutUsTxt = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    const ourTeamTxt = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    const ourMissionTxt = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'

    return (
        <WrapperAccordion>
            <AccordionItem custom={1} title = 'About us' content ={aboutUsTxt}/>
            <AccordionItem custom={2} title = 'Our team' content = {ourTeamTxt}/>
            <AccordionItem custom={3} title = 'Our mission' content = {ourMissionTxt}/>
        </WrapperAccordion>
    )
}