import PropTypes from 'prop-types';
import Container from "@/components/shared/container/Container";
import './MobileBody.scss';

export default function MobileBody ({firstList, secondList}) {

    return (
        <Container className = 'mobile-container-services'>
            {firstList}
            {secondList}
        </Container>
    )
}


MobileBody.propTypes = {
    firstList: PropTypes.node.isRequired,
    secondList: PropTypes.node.isRequired,
}