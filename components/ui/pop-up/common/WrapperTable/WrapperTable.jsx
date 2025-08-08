import PropTypes from  'prop-types';
import './WrapperTable.scss';

export default function WrapperTable ({children}) {
    return (
        <section className = 'table-popUp'>
            {children}
        </section>
    )
}

WrapperTable.propTypes = {
    children: PropTypes.node.isRequired,
}