import WrapperAccordion from "@/components/shared/Accordion/WrapperAccordion/WrapperAccordion";
import AccordionItem from "@/components/shared/Accordion/AccordionItem/AccordionItem";

export default function AccordionBase () {
    const aboutUsTxt = 'We are a creative NFT studio specializing in crafting unique digital collections and art projects for blockchain platforms. Bringing together artists, developers, and marketers, we turn ideas into sought-after tokens that inspire and deliver value to their owners. Our expertise allows us to launch projects from concept to sale, providing full support at every stage of creation and promotion.'
    const ourTeamTxt = 'Our team consists of professionals with experience in digital art, game design, marketing, and blockchain technologies. We value creativity, attention to detail, and a drive for innovation, while our collaborative work helps us find unique solutions for every project. Together, we create collections that stand out among thousands of others and become part of NFT industry history.'
    const ourMissionTxt = 'Our mission is to unlock the potential of digital art and make NFTs accessible and valuable to a broad audience. We believe in the power of blockchain technology as a way to preserve and share creativity across the globe. By creating unique collections, we aim to inspire, build communities, and contribute to the growth of the decentralized art economy.'

    return (
        <WrapperAccordion>
            <AccordionItem custom={1} title = 'About us' content ={aboutUsTxt}/>
            <AccordionItem custom={2} title = 'Our team' content = {ourTeamTxt}/>
            <AccordionItem custom={3} title = 'Our mission' content = {ourMissionTxt}/>
        </WrapperAccordion>
    )
}