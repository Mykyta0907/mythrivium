import BasePopUp from "@/components/ui/pop-up/ui/BasePopUp/BasePopUp";
import {decodedSlug} from "@/lib/decodedSlug";
export const dynamic = 'force-dynamic';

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
        console.error('Failed to fetch gallery metadata');
        return {title: 'Gallery not found'};
    }

    return await res.json();
}

export default async function JobId ({params: {slug}}) {
    const decodSlug = decodedSlug(slug);
    const foundItem = await fetchJobId(decodSlug);

    return <BasePopUp foundItem = {foundItem}/>
}