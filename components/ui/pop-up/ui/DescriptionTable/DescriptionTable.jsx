"use client";


import {usePathname, useRouter} from 'next/navigation';
import PropTypes from 'prop-types';
import {memo, useCallback} from "react";
import SocialList from '@/components/layout/Footer/SocialList/SocialList';
import './DescriptionTable.scss';

const pages = ['/Cyber Girls', '/Cyko', '/Kittens', '/Mentals', '/Doomsday', '/Bulldogs'];
const nameItems = ['Cyber Girls', 'Cyko', 'Kittens', 'Mentals', 'Doomsday', 'Bulldogs'];

function DescriptionTable ({name, body}) {
    const router = useRouter();
    const pathname = usePathname();
    const getPath = '' + decodeURIComponent(pathname.split('/').slice(2));

    const handleNext = useCallback(() => {
        const decodedIndex = "/" + decodeURIComponent(pathname).split('/').slice(2).join('');
        const currentIndex = pages.indexOf(decodedIndex);
        const nextIndex = (currentIndex + 1) % pages.length;


        router.push(`/jobs/${pages[nextIndex]}`);
    }, [pathname, router]);
    const handlePrev = useCallback(() => {
        const decodedIndex = "/" + decodeURIComponent(pathname).split('/').slice(2).join('');
        const currentIndex = pages.indexOf(decodedIndex);

        if (currentIndex === -1) return;

        const prevIndex = (currentIndex - 1 + pages.length) % pages.length;

        router.push(`/jobs/${pages[prevIndex]}`);
    }, [pathname, router]);
    const routeToJobs = useCallback(() => {
        router.push('/jobs');
        console.log('render jobs');
    }, [router]);

    function getNextPage (currentPage) {
        const currentIndex = nameItems.indexOf(currentPage);
        if (currentIndex === -1) return null;
        return nameItems[(currentIndex + 1) % nameItems.length];
    }
    function getPrevPage (currentPage) {
        const currentIndex = nameItems.indexOf(currentPage);
        if (currentIndex === -1) return null;
        return nameItems[(currentIndex - 1 + nameItems.length) % nameItems.length];
    }

    return (
        <article className = 'description'>
            <h2 className = 'description-name'>{name}</h2>
            <button onClick = {routeToJobs} className = 'description-cross'>×</button>
            <p className = 'description-body'>{body}</p>
            <p className = 'description-body'>{body}</p>
            <SocialList type = 'rotated'/>
            <div className = 'description-footer'>
                <div className = 'box-footer'>
                    <button onClick = {handlePrev} className = 'btn-style'>prev</button>
                    <strong>{getPrevPage(getPath)}</strong>
                </div>
                <div className = 'box-footer'>
                    <button onClick = {handleNext} className = 'btn-style'>next</button>
                    <strong>{getNextPage(getPath)}</strong>
                </div>
            </div>
        </article>
    )
}

DescriptionTable.propTypes = {
    name: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
}

export default memo(DescriptionTable)