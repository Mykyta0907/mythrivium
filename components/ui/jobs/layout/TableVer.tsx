import { ReactNode } from "react";
import Wrapper from "@/components/shared/wrapper/Wrapper";
import Container from "@/components/shared/container/Container";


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
