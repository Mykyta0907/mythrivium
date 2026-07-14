import { ReactNode } from "react";
import Wrapper from "@/shared/ui/Wrapper";
import Container from "@/shared/ui/Container";


interface TableVerProps {
  firstSectionItems: ReactNode;
  secondSectionItems: ReactNode;
  thirdSectionItems: ReactNode;
}

export default function TableVer({ firstSectionItems, secondSectionItems, thirdSectionItems }: TableVerProps) {
  return (
      <Wrapper className = 'jobs-table'>
        <Container className = 'first-section'>
          {firstSectionItems}
        </Container>
        <Container className = 'second-section'>
          {secondSectionItems}
        </Container>
        <Container className = 'third-section'>
          {thirdSectionItems}
        </Container>
      </Wrapper>
  );
}
