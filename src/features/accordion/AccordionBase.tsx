import AccordionItem from "@/features/accordion/AccordionItem";
import {aboutUsTxt, ourMissionTxt, ourTeamTxt,} from "@/shared/config/constants";
import List from "@/shared/ui/List";

export default function AccordionBase () {
    return (
        <List className = 'accordion'>
            <AccordionItem custom = {1} title = 'About us' content = {aboutUsTxt}/>
            <AccordionItem custom = {2} title = 'Our team' content = {ourTeamTxt}/>
            <AccordionItem custom = {3} title = 'Our mission' content = {ourMissionTxt}/>
        </List>
    );
}