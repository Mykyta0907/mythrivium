import PropTypes from 'prop-types';
import './MobileBody.scss';

export default function MobileBody ({firstList, secondList}) {

    return (
        <div className = 'mobile-container-services'>
            {firstList}
            {secondList}
        </div>
    )
}


MobileBody.propTypes = {
    firstList: PropTypes.node.isRequired,
    secondList: PropTypes.node.isRequired,
}