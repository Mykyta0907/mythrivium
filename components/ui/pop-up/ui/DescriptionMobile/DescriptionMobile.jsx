"use client";


import PropTypes from 'prop-types';
import SocialList from "@/components/layout/Footer/SocialList/SocialList";
import {usePathname, useRouter} from "next/navigation";
import {useCallback} from "react";
import './DescriptionMobile.scss';

export default function DescriptionMobile ({body}) {
    const router = useRouter();
    const pathname = usePathname();
    const getPath = '' + decodeURIComponent(pathname.split('/').slice(2));
    const pages = ['/Cyber Girls', '/Cyko', '/Kittens', '/Mentals', '/Doomsday', '/Bulldogs'];
    const nameItems = ['Cyber Girls', 'Cyko', 'Kittens', 'Mentals', 'Doomsday', 'Bulldogs'];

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
        <article className = 'mobile-description'>
            <p className = 'mobile-description-body'>{body}</p>
            <SocialList type = 'rotated'/>
            <div className = 'mobile-description-footer'>
                <div className = 'mobile-box-footer btn-left-txt'>
                    <button onClick = {handlePrev} className = 'btn-style btn-left-txt'>prev</button>
                    <strong className = 'prev-txt'>{getPrevPage(getPath)}</strong>
                </div>
                <div className = 'mobile-box-footer btn-right-txt'>
                    <button onClick = {handleNext} className = 'btn-style'>next</button>
                    <strong className = 'next-txt'>{getNextPage(getPath)}</strong>
                </div>
            </div>
        </article>
    )
}

DescriptionMobile.propTypes = {
    body: PropTypes.string.isRequired,
}