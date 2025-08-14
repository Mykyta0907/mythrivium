import BasePopUp from "@/components/ui/pop-up/ui/BasePopUp/BasePopUp";
import {decodedSlug} from "@/lib/decodedSlug";

async function galleryData () {
    const response = await fetch("http://localhost:3000/api/gallery", {
        cache: "force-cache",
        next: {revalidate: 5000},
    });
    return await response.json();
}

export default async function JobId ({params: {slug}}) {
    const gallery = await galleryData();
    return <BasePopUp galleryData = {gallery} slug = {decodedSlug(slug)}/>
}