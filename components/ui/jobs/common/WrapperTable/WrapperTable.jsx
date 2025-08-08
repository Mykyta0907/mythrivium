import PropTypes from 'prop-types';
import './WrapperTable.scss';

export default function WrapperTable ({firstSectionItems, secondSectionItems, thirdSectionItems}) {
    return (
        <section className = 'jobs-table'>
            <div className = 'first-section'>
                {firstSectionItems}
            </div>
            <div className = 'second-section'>
                {secondSectionItems}
            </div>
            <div className = 'third-section'>
                {thirdSectionItems}
            </div>
        </section>
    )
}


WrapperTable.propTypes = {
    firstSectionItems: PropTypes.node.isRequired,
    secondSectionItems: PropTypes.node.isRequired,
    thirdSectionItems: PropTypes.node.isRequired,
}