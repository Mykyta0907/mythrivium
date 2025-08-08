"use client";

import {memo,useCallback} from "react";
import PropTypes from 'prop-types';
import SocialList from "@/components/layout/Footer/SocialList/SocialList";
import './DescriptionMobile.scss';

const pages = ['/Cyber Girls', '/Cyko', '/Kittens', '/Mentals', '/Doomsday', '/Bulldogs'];

export default function DescriptionMobile ({body}) {


    return (
        <article className = 'mobile-description'>
            <p className = 'mobile-description-body'>{body}</p>
            <p className = 'mobile-description-body'>{body}</p>
            <SocialList type = 'rotated'/>
            <div className = 'mobile-description-footer'>
                <div className = 'mobile-box-footer btn-left-txt'>
                    <button className = 'btn-style btn-left-txt'>prev</button>
                    <strong className='prev-txt'>Bulldogs</strong>
                </div>
                <div className = 'mobile-box-footer btn-right-txt'>
                    <button className = 'btn-style'>next</button>
                    <strong className='next-txt'>Cyko</strong>
                </div>
            </div>
        </article>
    )
}

DescriptionMobile.propTypes = {
    body: PropTypes.string.isRequired,
}