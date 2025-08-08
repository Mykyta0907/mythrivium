import PropTypes from 'prop-types';

import './WrapperNFT.scss';

export default function WrapperNFT ({children, type}) {

    switch (type.toLowerCase()) {

    case 'table':
        return (
            <section className = 'nft'>
                {children}
            </section>
        )

    case 'mobile':
        return (
            <section className = 'nft-mobile'>
                {children}
            </section>
        )
    }
}

WrapperNFT.propTypes = {
    children: PropTypes.node.isRequired,
    type: PropTypes.string.isRequired
}


