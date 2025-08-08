import WrapperFooter from '@/components/layout/Footer/WrapperFooter/WrapperFooter';
import SocialList from "@/components/layout/Footer/SocialList/SocialList";

export default function BaseFooter({children}){

    return (
        <WrapperFooter>
            <SocialList type='default'/>
            {children}
        </WrapperFooter>
    )
}