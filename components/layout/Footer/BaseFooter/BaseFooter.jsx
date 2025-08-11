import WrapperFooter from '@/components/layout/Footer/WrapperFooter/WrapperFooter';
import SocialList from "@/components/layout/Footer/SocialList/SocialList";
import PropTypes from "prop-types";

export default function BaseFooter ({children, type = "default"}) {

    switch (type) {

    case "default":
        return (
            <WrapperFooter type = "default">
                <SocialList type = "default"/>
                {children}
            </WrapperFooter>
        )

    case "modal":
        return (
            <WrapperFooter type = "modal">
                <SocialList type = "default"/>
            </WrapperFooter>
        )

    default:
        return null;
    }
}

BaseFooter.propTypes = {
    children: PropTypes.node.isRequired,
    type: PropTypes.string
}