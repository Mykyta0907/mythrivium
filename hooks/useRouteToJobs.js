import {useRouter} from "next/navigation";
import {useCallback} from "react";

export const useRouteToJobs = () => {
    const router = useRouter();

    const routeToJobs = useCallback(() => {
        router.push("/jobs");
    }, [router]);

    return { routeToJobs };
};
