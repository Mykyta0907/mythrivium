import PropTypes from 'prop-types';
import Wrapper from '@/components/shared/wrapper/Wrapper'

export default function TableVer ({firstSectionItems, secondSectionItems, thirdSectionItems}) {
    return (
        <Wrapper className = 'jobs-table'>
            <div className = 'first-section'>
                {firstSectionItems}
            </div>
            <div className = 'second-section'>
                {secondSectionItems}
            </div>
            <div className = 'third-section'>
                {thirdSectionItems}
            </div>
        </Wrapper>
    )
}

TableVer.propTypes = {
    firstSectionItems: PropTypes.node.isRequired,
    secondSectionItems: PropTypes.node.isRequired,
    thirdSectionItems: PropTypes.node.isRequired,
}
