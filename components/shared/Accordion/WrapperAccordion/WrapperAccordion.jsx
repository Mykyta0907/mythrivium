import PropTypes from 'prop-types';
import './WrapperAccordion.scss';

export default function WrapperAccordion ({children}) {
    return (
        <ul className = 'accordion'>
            {children}
        </ul>
    )
}

WrapperAccordion.propTypes = {
    children: PropTypes.node.isRequired,
}