import type { FooterProps } from "@/shared/types/components";
import WrapperFooter from "@/widgets/footer/WrapperFooter";
import SocialList from "@/features/social-links/SocialList";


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
