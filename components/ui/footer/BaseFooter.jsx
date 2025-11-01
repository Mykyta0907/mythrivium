import WrapperFooter from '@/components/ui/footer/WrapperFooter';
import SocialList from "@/components/shared/social-list/SocialList";
import PropTypes from "prop-types";

export default function BaseFooter ({children, type = "default"}) {

    switch (type.toLowerCase()) {

    case "default":
        return (
            <WrapperFooter>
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