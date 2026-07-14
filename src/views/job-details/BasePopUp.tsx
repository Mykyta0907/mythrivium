import PopUpMobile from "@/views/job-details/PopUpMobile";
import PopUpDesktop from "@/views/job-details/PopUpDesktop";
import WrapperAdaptive from "@/shared/ui/WrapperAdaptive";
import { NFTData } from "@/shared/types/global";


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


