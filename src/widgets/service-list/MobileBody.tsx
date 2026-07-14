import { ReactNode } from "react";
import Container from "@/shared/ui/Container";
import "./MobileBody.scss";

export default function MobileBody ({firstList, secondList}: { firstList: ReactNode; secondList: ReactNode }) {

    return (
        <Container className = 'mobile-container-services'>
            {firstList}
            {secondList}
        </Container>
    );
}