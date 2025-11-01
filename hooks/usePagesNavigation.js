import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";
import { pages } from "@/constants/constants";

export const usePagesNavigation = () => {
    const pathname = usePathname();
    const router = useRouter();

    const currentPath = "/" + pathname.split("/")[1];
    const getPath = decodeURIComponent(currentPath);

    const handleNext = useCallback(() => {
        const decodedPath = "/" + pathname.split("/")[1];
        const currentIndex = pages.indexOf(decodedPath);

        if (currentIndex === -1) return;

        const nextIndex = (currentIndex + 1) % pages.length;
        router.push(pages[nextIndex]);

        console.log("➡️ next:", pages[nextIndex]);
    }, [pathname, router]);

    const handlePrev = useCallback(() => {
        const decodedPath = "/" + pathname.split("/")[1];
        const currentIndex = pages.indexOf(decodedPath);

        if (currentIndex === -1) return;

        const prevIndex = (currentIndex - 1 + pages.length) % pages.length;
        router.push(pages[prevIndex]);

        console.log("⬅️ prev:", pages[prevIndex]);
    }, [pathname, router]);

    return { getPath, handleNext, handlePrev };
};
