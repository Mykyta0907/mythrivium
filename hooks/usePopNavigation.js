import {usePathname, useRouter} from "next/navigation";
import {useCallback} from "react";
import {pagesPop} from "@/constants/constants";

export const usePopNavigation = () => {
    const pathname = usePathname();
    const router = useRouter();
    const getPath = decodeURIComponent(pathname.split("/").slice(2).join(""));

    const handleNext = useCallback(() => {
        const decodedIndex = "/" + decodeURIComponent(pathname).split("/").slice(2).join("");
        const currentIndex = pagesPop.indexOf(decodedIndex);

        if (currentIndex === -1) return;

        const nextIndex = (currentIndex + 1) % pagesPop.length;

        router.push(`/jobs/${pagesPop[nextIndex]}`);
    }, [pathname, router]);

    const handlePrev = useCallback(() => {
        const decodedIndex = "/" + decodeURIComponent(pathname).split("/").slice(2).join("");
        const currentIndex = pagesPop.indexOf(decodedIndex);

        if (currentIndex === -1) return;

        const prevIndex = (currentIndex - 1 + pagesPop.length) % pagesPop.length;

        router.push(`/jobs/${pagesPop[prevIndex]}`);
    }, [pathname, router]);

    return {getPath, handleNext, handlePrev};
};