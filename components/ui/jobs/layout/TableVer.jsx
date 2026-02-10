import PropTypes from "prop-types";
import Wrapper from "@/components/shared/wrapper/Wrapper";
import Container from "@/components/shared/container/Container";


export default function TableVer({ firstSectionItems, secondSectionItems, thirdSectionItems }) {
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

TableVer.propTypes = {
  firstSectionItems: PropTypes.node.isRequired,
  secondSectionItems: PropTypes.node.isRequired,
  thirdSectionItems: PropTypes.node.isRequired,
};
