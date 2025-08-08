import PropTypes from 'prop-types';

import './WrapperMobile.scss';



export default function WrapperMobile ({children}) {
    return (
        <section className = "mobile-about">
            {children}
        </section>
    )
}


WrapperMobile.propTypes = {
    children: PropTypes.node.isRequired,
}