import PopUpMobile from "@/components/ui/pop-up/ui/PopUpMobile";
import PopUpDesktop from "@/components/ui/pop-up/ui/PopUpDesktop";
import WrapperAdaptive from "@/components/shared/wrapper-adaptive/WrapperAdaptive";
import { NFTData } from "@/types/global";


export default function BasePopUp({ foundItem }: { foundItem: NFTData }) {
  const { images, name, collectionDescription } = foundItem || {};

  return (
      <WrapperAdaptive size = {1150} mobileVersion = {
        <PopUpMobile imagesArray = {images} name = {name} body = {collectionDescription}/>
      } desktopVersion = {
        <PopUpDesktop name = {name} body = {collectionDescription} imagesArray = {images}/>
      }/>
  );
}


