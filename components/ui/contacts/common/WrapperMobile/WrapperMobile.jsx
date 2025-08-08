import PropTypes from 'prop-types';

import './WrapperMobile.scss';

export default function WrapperMobile ({children}) {
    return (
        <section className = 'mobile-contacts'>
            <div className = 'mobile-form-header'>
                <h1 className = 'form-txt'>Write to us</h1>
                <p className = 'form-txt'>We are a studio that develops and creates digital art.</p>
            </div>
            {children}
        </section>
    )
}



WrapperMobile.propTypes = {
    children: PropTypes.node.isRequired,
}