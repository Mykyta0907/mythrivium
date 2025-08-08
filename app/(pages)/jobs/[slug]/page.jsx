import BasePopUp from "@/components/ui/pop-up/ui/BasePopUp/BasePopUp";








export default async function JobId ({params: {slug}}) {
    const decoderSlug = (slug) => {
        return decodeURIComponent(slug);
    };

    return (
        <BasePopUp slug = {decoderSlug(slug)}/>
    );
}