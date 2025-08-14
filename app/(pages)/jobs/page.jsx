import JobsBase from "@/components/ui/jobs/ui/JobsBase/JobsBase";

async function jobsData () {
    const response = await fetch("http://localhost:3000/api/jobs", {
        cache: "force-cache",
        next: {revalidate: 5000},
    });
    return await response.json();
}

export default async function Jobs () {
    const jobs = await jobsData();
    return <JobsBase jobsData = {jobs}/>;
}