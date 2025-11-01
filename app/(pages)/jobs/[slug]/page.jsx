import BasePopUp from "@/components/ui/pop-up/ui/BasePopUp";
import {decodedSlug} from "@/helper/decodedSlug";

export async function generateMetadata ({params: {slug}}) {
    const foundItem = await fetchJobId(slug);

    if (!foundItem) {
        console.error("Could not find a job id");
    }

    return {
        title: foundItem.name || 'Not found',
        description: foundItem.collectionDescription || 'Not found',
    };
}

export async function fetchJobId (slug) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/gallery/${slug}`);

    if (!res.ok) {
        return {title: 'Gallery not found'};
    }

    return await res.json();
}

export default async function JobId ({params: {slug}}) {
    const decodSlug = decodedSlug(slug);
    const foundItem = await fetchJobId(decodSlug);
    console.log(foundItem);

    return <BasePopUp foundItem = {foundItem}/>
}