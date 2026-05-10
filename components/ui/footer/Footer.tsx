import type { FooterProps } from "@/types/components";
import WrapperFooter from "@/components/ui/footer/WrapperFooter";
import SocialList from "@/components/shared/social-list/SocialList";


export default function Footer({ children, type = "default" }: Partial<FooterProps>) {
  switch (type.toLowerCase()) {
    case "default":
      return (
          <WrapperFooter>
            <SocialList type="default"/>
            { children }
          </WrapperFooter>
      );

    case "modal":
      return (
          <WrapperFooter type="modal">
            <SocialList type="default"/>
          </WrapperFooter>
      );

    default:
      return null;
  }
}
