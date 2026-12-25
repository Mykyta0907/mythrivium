import { icons } from "@/shared/config/constants";
import "./SiteFooter.scss";


export default function SiteFooter() {
  return (
      <footer className="wrap site-footer">
        <p>Mythrivium NFT Studio</p>
        <ul className="site-footer__icons" aria-hidden="true">
          { icons.map((icon, index) => <li key={ index }>{ icon }</li>) }
        </ul>
      </footer>
  );
}
