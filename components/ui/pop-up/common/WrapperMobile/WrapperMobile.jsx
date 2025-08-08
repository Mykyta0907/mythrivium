"use client";

import PropTypes from "prop-types";
import {useRouter} from "next/navigation";
import {useCallback} from "react";
import './WrapperMobile.scss';

export default function WrapperMobile({name,children}){
    const router = useRouter();

    const routeToJobs = useCallback(() => {
        router.push('/jobs');
        console.log('render jobs');
    }, [router]);

    return (
        <section className = 'mobile-popUp'>
            <header className='header-popUp'>
                <h2 className = 'mobile-description-name'>{name}</h2>
                <button onClick = {routeToJobs} className = 'mobile-description-cross'>×</button>
            </header>
            {children}
        </section>
    )
}


WrapperMobile.propTypes = {
    children: PropTypes.node.isRequired,
    name: PropTypes.string.isRequired
}