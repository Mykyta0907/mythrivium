import PropTypes from "prop-types";
import PopUpMobile from "@/components/ui/pop-up/ui/PopUpMobile";
import PopUpDesktop from "@/components/ui/pop-up/ui/PopUpDesktop";
import WrapperAdaptive from "@/components/shared/wrapper-adaptive/WrapperAdaptive";


export default function BasePopUp({ foundItem }) {
  const { images, name, collectionDescription } = foundItem || {};

  console.log("foundItem", foundItem);
  return (
      <WrapperAdaptive size = {1150} mobileVersion = {
        <PopUpMobile imagesArray = {images} name = {name} body = {collectionDescription}/>
      } desktopVersion = {
        <PopUpDesktop name = {name} body = {collectionDescription} imagesArray = {images}/>
      }/>
  );
}

BasePopUp.propTypes = {
  foundItem: PropTypes.object.isRequired,
};

